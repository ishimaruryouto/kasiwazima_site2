import Image from "next/image";
import TopMainvisual from "./component/topMainvisual/topMainvisual";
import Explanation from "./component/explanation/explanation";
import Appearance from "./component/appearance/appearance";
import About from "./component/topAbout/topAbout";
export const dynamic = "force-dynamic";
export default function Top() {
  return (
    <>
      <TopMainvisual />
      <Explanation />
      <Appearance />
      <About />
    </>
  );
}
