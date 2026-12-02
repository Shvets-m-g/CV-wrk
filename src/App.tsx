import { useRef } from "react";
import { FinalSection } from "./components/FinalSection/FinalSection";
import IntroSection from "./components/IntroSection/IntroSection";
import { MyWorkBlock } from "./components/MyWorkBlock/MyWorkBlock";
import { InteractionPoster } from "./components/InteractionPoster/InteractionPoster";
import { ExperienceBlock } from "./components/ExperienceBlock/ExperienceBlock";
import { InfoBlock } from "./components/InfoBlock/InfoBlock";
import { experienceIntroConfig, workIntroConfig } from "./data/portfolioConfig";
import * as s from "./styles/styles.css";
import { DecorativeWaves } from "./components/DecorativeWaves/DecorativeWaves";

function App() {
  const introRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);
  const contactsRef = useRef<HTMLElement | null>(null);

  return (
    <main className={s.appContainer}>
      <IntroSection introRef={introRef} />
      <InfoBlock {...experienceIntroConfig} />
      <DecorativeWaves lines={3} side="left" />
      <ExperienceBlock ref={experienceRef} />
      <InfoBlock {...workIntroConfig} />
      <InteractionPoster />
      <MyWorkBlock />
      <DecorativeWaves side="right" dark />
      <FinalSection ref={contactsRef} />
    </main>
  );
}

export default App;
