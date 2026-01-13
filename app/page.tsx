import Image from "next/image";
import TopMainvisual from "./component/topMainvisual/topMainvisual";
import Explanation from "./component/explanation/explanation";
import Appearance from "./component/appearance/appearance";

export default function Top() {
  return (
    <>
      <TopMainvisual />
      <Explanation />
      <Appearance />
    </>
  );
}
