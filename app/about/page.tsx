import styles from "./page.module.scss";
import AboutMainvisual from "../component/aboutMainvisual/aboutMainvisual";
import AboutWhatIs from "../component/aboutWhatIs/aboutWhatIs";
import AboutLandscapeLife from "../component/aboutLandscapeLife/aboutLandscapeLife";
import AboutEnjoy from "../component/aboutEnjoy/aboutEnjoy";

export default function About() {
    return (
        <>
            <AboutMainvisual />
            <div className={styles.about_container}>
                <AboutWhatIs />
                <AboutLandscapeLife />
                <AboutEnjoy />
            </div>
        </>
    );
}