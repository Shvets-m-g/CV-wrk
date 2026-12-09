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
  return (
    <main className={s.appContainer}>
      <IntroSection />
      <InfoBlock {...experienceIntroConfig} />
      <DecorativeWaves lines={3} side="left" />
      <ExperienceBlock />
      <InfoBlock {...workIntroConfig} />
      <InteractionPoster />
      <MyWorkBlock />
      <DecorativeWaves side="right" dark />
      <FinalSection />
    </main>
  );
}

export default App;
