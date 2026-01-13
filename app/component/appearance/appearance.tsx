import styles from "./appearance.module.scss";
import Image from "next/image";
import { getDolphinToday } from "../../lib/dolphin";

import type { DolphinLabel } from "../../lib/dolphin";

function getStatusImage(label: DolphinLabel) {
    switch (label) {
        case "GOOD":
            return {
                src: "/img/dolphin_rate_good.png",
                alt: "イルカ出現率 GOOD",
            };
        case "FAIR":
            return {
                src: "/img/dolphin_rate_fair.png",
                alt: "イルカ出現率 FAIR",
            };
        case "POOR":
        default:
            return {
                src: "/img/dolphin_rate_poor.png",
                alt: "イルカ出現率 POOR",
            };
    }
}

export default async function Appearance() {
    const dolphin = await getDolphinToday();

    const statusImage = getStatusImage(dolphin.label);

    return (
        <>
            <div className={styles.wrapper}>
                <div className={styles.video_wrap}>
                    <video src="/img/top_dolphin.mov" autoPlay loop muted playsInline>
                    </video>
                </div>
                <h2 className={styles.h2}>
                    Today's<br />
                    dolphin<br />
                    appearance<br />
                    rate
                </h2>
                <p>柏島の海が教えてくれる、今日の出会いのチャンス。</p>

                <section className={styles.appearance_wrap}>
                    <h2>今日のイルカ出現しやすさ</h2>
                    <p>{dolphin.label}</p>
                    <p>スコア：{dolphin.totalScore}</p>

                    {/* イルカの出現率を三段階で表示（現状は仮置きの固定） */}
                    <Image
                        src={statusImage.src}
                        alt={statusImage.alt}
                        width={200}
                        height={200}
                    />
                    <ul>
                        <li>天気：{dolphin.weatherLabel}</li>
                        <li>水温：{dolphin.waterTemp} ℃</li>
                        <li>波：{dolphin.waveHeight} m</li>
                        <li>風：{dolphin.windSpeed} m/s</li>
                    </ul>
                </section>
            </div>
        </>
    );
}