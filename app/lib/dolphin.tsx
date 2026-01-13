// app/lib/dolphin.ts

export type DolphinLabel = "GOOD" | "FAIR" | "POOR";

export type DolphinConditions = {
    label: DolphinLabel;      // GOOD / FAIR / POOR
    totalScore: number;       // 0〜100
    weatherLabel: string;     // 天気ラベル（晴れ / くもり / 雨）
    waterTemp: number;        // 水温（℃）
    waveHeight: number;       // 波の高さ（m）
    windSpeed: number;        // 風速（m/s）
    airTemp: number;          // 気温（℃）
    month: number;            // 月（1〜12）
};

// -----------------------------
// スコア計算用のヘルパー関数たち
// -----------------------------

function scoreWaveHeight(h: number): number {
    if (h <= 0.5) return 30;
    if (h <= 1.0) return 22;
    if (h <= 1.5) return 15;
    if (h <= 2.5) return 8;
    return 0;
}

function scoreWindSpeed(s: number): number {
    if (s <= 3) return 20;
    if (s <= 6) return 14;
    if (s <= 9) return 7;
    return 0;
}

function scoreWaterTemp(t: number): number {
    if (t >= 22 && t <= 26) return 25;
    if ((t >= 20 && t < 22) || (t > 26 && t <= 28)) return 18;
    if ((t >= 18 && t < 20) || (t > 28 && t <= 30)) return 10;
    return 3;
}

function weatherCodeToLabelAndScore(code: number): { label: string; score: number } {
    // Open-Meteo の weather_code をざっくり3分類
    // https://open-meteo.com/en/docs 参照前提
    let label = "不明";
    let score = 0;

    if ([0, 1].includes(code)) {
        label = "晴れ";
        score = 15;
    } else if ([2, 3, 45, 48].includes(code)) {
        label = "くもり";
        score = 8;
    } else {
        // 雨・雪・雷など
        label = "雨・荒れ気味";
        score = 0;
    }

    return { label, score };
}

function scoreSeason(month: number): number {
    // 4〜9月が出やすいシーズン
    if (month >= 4 && month <= 9) return 10;
    if (month === 3 || month === 10) return 6;
    return 2;
}

function scoreToLabel(total: number): DolphinLabel {
    if (total >= 66) return "GOOD";
    if (total >= 31) return "FAIR";
    return "POOR";
}

// -----------------------------
// メイン関数：今日のイルカ条件を取得
// -----------------------------

export async function getDolphinToday(): Promise<DolphinConditions> {
    const url =
        "https://marine-api.open-meteo.com/v1/marine" +
        "?latitude=32.783" +
        "&longitude=132.693" +
        "&hourly=wave_height,wind_speed_10m,sea_surface_temperature,temperature_2m,weather_code" +
        "&forecast_days=1" + // 今日1日分だけ
        "&timezone=Asia%2FTokyo";

    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
        console.error("Open-Meteo status:", res.status, res.statusText);
        throw new Error("Open-Meteoの取得に失敗しました");
    }

    const data = await res.json();

    const hourly = data.hourly;

    // =========================
    // 今日1日分の「平均値」を代表値にする
    // =========================
    const count = hourly.time.length; // だいたい24件想定
    const n = Math.min(count, 24);

    const avg = (arr: number[]) =>
        arr.slice(0, n).reduce((sum, v) => sum + v, 0) / n;

    const waveHeight = avg(hourly.wave_height as number[]);
    const windSpeed = avg(hourly.wind_speed_10m as number[]);
    const waterTemp = avg(hourly.sea_surface_temperature as number[]);
    const airTemp = avg(hourly.temperature_2m as number[]);

    // 天気コードはとりあえず1時間目を採用（平均しない前提のものなので）
    const weatherCode = (hourly.weather_code as number[])[0];
    const { label: weatherLabel, score: weatherScore } =
        weatherCodeToLabelAndScore(weatherCode);

    // 季節判定（日本時間でOK）
    const now = new Date();
    const month = now.getMonth() + 1;

    // =========================
    // スコア計算
    // =========================
    const waveScore = scoreWaveHeight(waveHeight);
    const windScore = scoreWindSpeed(windSpeed);
    const waterTempScore = scoreWaterTemp(waterTemp);
    const seasonScore = scoreSeason(month);

    const totalScore =
        waveScore + windScore + waterTempScore + weatherScore + seasonScore;

    const label = scoreToLabel(totalScore);

    // 小数を少し整える
    const round1 = (v: number) => Math.round(v * 10) / 10;

    return {
        label,
        totalScore: Math.round(totalScore),
        weatherLabel,
        waterTemp: round1(waterTemp),
        waveHeight: round1(waveHeight),
        windSpeed: round1(windSpeed),
        airTemp: round1(airTemp),
        month,
    };
}