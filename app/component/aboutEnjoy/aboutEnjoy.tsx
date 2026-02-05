"use client";

// app/component/about/AboutEnjoy.tsx
import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./aboutEnjoy.module.scss";

export default function AboutEnjoy() {
    const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

    useEffect(() => {
        const els = itemRefs.current.filter(Boolean) as HTMLDivElement[];
        if (els.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add(styles.is_active);
                    observer.unobserve(entry.target); // 1回だけ
                });
            },
            { threshold: 0.5 }
        );

        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <h2 className={styles.h2}>柏島の楽しみ方</h2>

            <div className={styles.card_wrap}>
                <div>
                    {/* 左上（1番目） */}
                    <div
                        ref={(el) => {
                            itemRefs.current[0] = el;
                        }}
                        className={`${styles.enjoy_card} ${styles.step1}`}
                        data-type="walk"
                    >
                        <h3>海沿いを散歩してイルカを探す</h3>
                        <p>
                            柏島の海岸沿いでは、運が良ければ野生のイルカが
                            <br />
                            姿を見せます。
                        </p>
                        <Image
                            src="/img/about_4.jpeg"
                            alt="柏島の砂浜"
                            width={440}
                            height={200}
                        />
                    </div>

                    {/* 左下（3番目） */}
                    <div
                        ref={(el) => {
                            itemRefs.current[2] = el;
                        }}
                        className={`${styles.enjoy_card} ${styles.step3}`}
                        data-type="dive"
                    >
                        <h3>ダイビングで海の世界をのぞく</h3>
                        <p>
                            透明度の高い海と豊富な魚たちに出会える、世界有数
                            <br />
                            のダイビングスポット。
                        </p>
                        <Image
                            src="/img/about_6.jpeg"
                            alt="ダイビングの写真"
                            width={440}
                            height={200}
                        />
                    </div>
                </div>

                <div>
                    {/* 右上（2番目） */}
                    <div
                        ref={(el) => {
                            itemRefs.current[1] = el;
                        }}
                        className={`${styles.enjoy_card} ${styles.step2}`}
                        data-type="view"
                    >
                        <h3>展望スポットから島と海を眺める</h3>
                        <p>
                            柏島ブルーを一望できる展望ポイントが点在していて、
                            <br />
                            特に晴れた日の海の色は圧倒される美しさ。
                        </p>
                        <Image
                            src="/img/about_5.jpeg"
                            alt="展望スポットの写真"
                            width={440}
                            height={200}
                        />
                    </div>

                    {/* 右下（4番目） */}
                    <div
                        ref={(el) => {
                            itemRefs.current[3] = el;
                        }}
                        className={`${styles.enjoy_card} ${styles.step4}`}
                        data-type="life"
                    >
                        <h3>港や集落をゆっくり散策する</h3>
                        <p>
                            島ならではの静かな雰囲気が残っていて、
                            <br />
                            海と生活が近い、のんびりとした時間が流れます。
                        </p>
                        <Image
                            src="/img/about_7.jpeg"
                            alt="港の写真"
                            width={440}
                            height={200}
                        />
                    </div>
                </div>

                <div className={styles.dolphin_decors} aria-hidden="true">
                    <span className={styles.dolphin} />
                    <span className={styles.dolphin} />
                    <span className={styles.dolphin} />
                </div>
            </div>

            <div className={styles.dolphin_illust2}>
                <Image
                    src="/img/dolphin_illust2.png"
                    alt="イルカのイラスト"
                    width={400}
                    height={200}
                />
            </div>
        </>
    );
}