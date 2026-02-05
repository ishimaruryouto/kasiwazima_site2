// app/lib/dolphin.ts

export type DolphinLabel = "GOOD" | "FAIR" | "POOR";

export type DolphinConditions = {
    label: DolphinLabel;
    totalScore: number;
    weatherLabel: string;
    waterTemp: number;
    waveHeight: number;
    windSpeed: number;
    airTemp: number;
    month: number;
};

// スコア計算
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
    if ([0, 1].includes(code)) return { label: "晴れ", score: 15 };
    if ([2, 3, 45, 48].includes(code)) return { label: "くもり", score: 8 };
    return { label: "雨・荒れ気味", score: 0 };
}
function scoreSeason(month: number): number {
    if (month >= 4 && month <= 9) return 10;
    if (month === 3 || month === 10) return 6;
    return 2;
}
function scoreToLabel(total: number): DolphinLabel {
    if (total >= 66) return "GOOD";
    if (total >= 31) return "FAIR";
    return "POOR";
}

// 「今の時刻」に一番近いhourly indexを取る（0時固定のズレ対策）
function pickNowIndex(times: string[]) {
    const now = Date.now();
    let best = 0;
    let bestDiff = Infinity;

    for (let i = 0; i < times.length; i++) {
        const t = new Date(times[i]).getTime();
        const diff = Math.abs(t - now);
        if (diff < bestDiff) {
            bestDiff = diff;
            best = i;
        }
    }
    return best;
}

export async function getDolphinToday(): Promise<DolphinConditions> {
    const lat = 32.783;
    const lon = 132.693;

    // 海（波・風・水温）
    const marineUrl =
        "https://marine-api.open-meteo.com/v1/marine" +
        `?latitude=${lat}` +
        `&longitude=${lon}` +
        "&hourly=wave_height,wind_speed_10m,sea_surface_temperature" +
        "&forecast_days=1" +
        "&timezone=Asia%2FTokyo";

    // 天気（weather_code）＆気温
    const forecastUrl =
        "https://api.open-meteo.com/v1/forecast" +
        `?latitude=${lat}` +
        `&longitude=${lon}` +
        "&hourly=weather_code,temperature_2m" +
        "&forecast_days=1" +
        "&timezone=Asia%2FTokyo";

    const [marineRes, forecastRes] = await Promise.all([
        fetch(marineUrl, { cache: "no-store" }),
        fetch(forecastUrl, { cache: "no-store" }),
    ]);

    if (!marineRes.ok) throw new Error("Open-Meteo(marine)の取得に失敗しました");
    if (!forecastRes.ok) throw new Error("Open-Meteo(forecast)の取得に失敗しました");

    const marine = await marineRes.json();
    const forecast = await forecastRes.json();

    const mh = marine.hourly;
    const fh = forecast.hourly;

    // 今日の代表値（海は平均）
    const n = Math.min((mh.time?.length ?? 0), 24);
    const avg = (arr: number[]) => arr.slice(0, n).reduce((s, v) => s + v, 0) / n;

    const waveHeight = avg(mh.wave_height as number[]);
    const windSpeed = avg(mh.wind_speed_10m as number[]);
    const waterTemp = avg(mh.sea_surface_temperature as number[]);

    // 天気は「今」に近い値を採用（0時固定だとズレる）
    const idx = pickNowIndex(fh.time as string[]);
    const weatherCode = (fh.weather_code as number[])[idx];
    const airTemp = (fh.temperature_2m as number[])[idx];

    const { label: weatherLabel, score: weatherScore } = weatherCodeToLabelAndScore(weatherCode);

    const month = new Date().getMonth() + 1;

    const totalScore =
        scoreWaveHeight(waveHeight) +
        scoreWindSpeed(windSpeed) +
        scoreWaterTemp(waterTemp) +
        weatherScore +
        scoreSeason(month);

    const round1 = (v: number) => Math.round(v * 10) / 10;

    return {
        label: scoreToLabel(totalScore),
        totalScore: Math.round(totalScore),
        weatherLabel,
        waterTemp: round1(waterTemp),
        waveHeight: round1(waveHeight),
        windSpeed: round1(windSpeed),
        airTemp: round1(airTemp),
        month,
    };
}