import { Changes } from '../components/home/Changes';
import { Close } from '../components/home/Close';
import { Hero } from '../components/home/Hero';
import { OldWay } from '../components/home/OldWay';
import { Piles } from '../components/home/Piles';
import { Process } from '../components/home/Process';
import { Split } from '../components/home/Split';
import { StageLoader } from '../components/stage/StageLoader';

export default function HomePage() {
  return (
    <>
      <StageLoader />
      <main>
      <Hero />
      <OldWay />
      <Split />
      <Changes />
      <Piles />
      <Process />
      <Close />
      </main>
    </>
  );
}
