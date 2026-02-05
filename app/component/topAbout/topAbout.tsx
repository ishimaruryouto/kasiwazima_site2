import styles from "./topAbout.module.scss";
import Link from "next/link";

export default function Top_about() {
    return (
        <>
            <div className={styles.wrapper}>
                <h2 className={styles.h2}>
                    About<br />
                    Kashiwazima
                </h2>
                <div className={styles.link_wrap}>
                    <Link href="/about">柏島について</Link>
                </div>
                <p>Weather data by Open-Meteo.com</p>
            </div>
        </>
    );
}