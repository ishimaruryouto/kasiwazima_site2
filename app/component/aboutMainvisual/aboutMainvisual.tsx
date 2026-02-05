import styles from "./aboutMainvisual.module.scss";
import Link from "next/link";
import Image from "next/image";

export default function aboutMainvisual() {
    return (
        <>
            <div className={styles.wrapper}>
                <h1 className={styles.h1}>
                    About<br />
                    Kashiwazima
                </h1>
                <p className={styles.p}>高知県の最西端にある、小さな島。</p>
                <div className={styles.video_wrap}>
                    {/* firebaseに動画を保存してそのリンクをsrcの中に入れる */}
                    <video src="https://firebasestorage.googleapis.com/v0/b/kashiwazima-site.firebasestorage.app/o/about_mainvisual.mov?alt=media&token=dc4b95ce-4756-4b0d-9659-6575ece42e18" autoPlay loop muted playsInline>
                    </video>
                </div>
            </div>
        </>
    );
}