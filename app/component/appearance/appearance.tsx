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
                <div className={styles.wrapper_bg}>
                    <div className={styles.video_wrap}>
                        <video src="https://firebasestorage.googleapis.com/v0/b/kashiwazima-site.firebasestorage.app/o/top_dolphin.mov?alt=media&token=0f1dbd51-e7aa-408a-bce2-91a8a266f004" autoPlay loop muted playsInline>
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
                        <div className={styles.badge}>
                            <Image src={statusImage.src} alt={statusImage.alt} width={200} height={200} />
                        </div>

                        <ul className={styles.metrics}>
                            <li><span>天気</span><span>{dolphin.weatherLabel}</span></li>
                            <li><span>水温</span><span>{dolphin.waterTemp} ℃</span></li>
                            <li><span>波</span><span>{dolphin.waveHeight} m</span></li>
                            <li><span>風</span><span>{dolphin.windSpeed} m/s</span></li>
                        </ul>
                    </section>
                </div>
            </div >
        </>
    );
}