import Film from "./Film";
import Hours from "./Hours";
import Mark from "./Mark";
import Opening from "./Opening";
import Runner from "./Runner";
import Runway from "./Runway";

export default function Home({ wide, tall }: { wide?: string; tall?: string }) {
  return (
    <>
      <Opening wide={wide} tall={tall} />
      <Hours />
      <Mark />
      <Film />
      <Runner />
      <Runway title="Dressed, head to foot" />
    </>
  );
}
