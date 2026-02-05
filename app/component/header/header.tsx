import Link from "next/link";
import Image from "next/image";
import styles from "./header.module.scss";

export default function Header() {
    return (
        <>
            <header className={styles.header}>
                <nav className={styles.nav}>
                    <Link href="/"><Image src="/img/Kasiwazima_logo.png" alt="ロゴ" width={100} height={50} /></Link>
                    <ul>
                        <li><Link href="/about">柏島について</Link></li>
                        {/* <li><Link href="#">アクセス</Link></li> */}
                    </ul>
                </nav>
            </header>
        </>
    );
}