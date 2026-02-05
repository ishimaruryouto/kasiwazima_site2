"use client";
import { useEffect, useRef } from "react";
import styles from "./aboutLandscapeLife.module.scss";
import Image from "next/image";

export default function aboutLandscapeLife() {

    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add(styles["is_active"]);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div className={styles.landscape_life}>
                <h2>風景・暮らし</h2>
                <p>
                    島にはのんびりした空気が漂い、夕暮れの景色は特に美しく、時間がゆっくり流れます。<br />
                    海沿いを歩くだけでも心地よく、柏島ならではの静かな旅の時間を味わえます。
                </p>
                <div className={styles.img_wrap}>
                    <Image src="/img/about_3.jpeg" alt="夕暮れの柏島を空から撮った写真" width={740} height={280} />
                    <div ref={ref} className={`${styles.animate}`}>
                        <Image src="/img/dolphin_illust.png" alt="イルカのイラスト" width={360} height={260} />
                        <Image src="/img/dolphin_illust.png" alt="イルカのイラスト" width={260} height={160} />
                    </div>
                </div>
            </div>
        </>
    );
}