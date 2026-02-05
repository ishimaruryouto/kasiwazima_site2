import styles from "./aboutWhatIs.module.scss";
import Image from "next/image";

export default function aboutWhatIs() {
    return (
        <>
            <div className={styles.wave_wrapper}>
                <div className={styles.wave_bg}>
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shape_fill}></path>
                    </svg>
                </div>
            </div>
            <div className={styles.what_is_wrap}>
                <h2>柏島とは？</h2>
                <div className={styles.what_is}>
                    <p>
                        柏島は、高知県の最西端に位置する、小さな島です。<br />
                        大月町の本土と橋でつながっていて、車でそのまま渡ることができます。
                    </p>
                    <div className={styles.img_container}>
                        <Image src="/img/top_mainvisual.jpeg" alt="柏島を空から撮った写真" width={300} height={200} />
                    </div>
                </div>

                <div className={styles.what_is}>
                    <p>
                        湾の中は波が入りにくく、海の透明度は 20〜30m と言われています。<br />
                        その美しさから「柏島ブルー」と呼ばれ、<br />
                        日本国内でもトップクラスの海の景観が広がっています。
                    </p>
                    <div className={styles.img_container}>
                        <Image src="/img/about_1.jpeg" alt="柏島の海" width={300} height={200} />
                    </div>
                </div>

                <div className={styles.what_is}>
                    <p>
                        この海域には日本の海に生息する魚の約3分の1が見られるほど、<br />
                        生態系が非常に豊かです。サンゴや小魚が多く、水中の色彩も鮮やかで、<br />
                        世界中のダイバーから人気のスポットになっています。
                    </p>
                    <div className={styles.img_container}>
                        <Image src="/img/about_2.jpeg" alt="柏島の珊瑚" width={300} height={200} />
                    </div>
                </div>
            </div>

        </>
    );
}

