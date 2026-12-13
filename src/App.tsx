import Navbar from './components/Navbar';
import Showcase from './components/Showcase';
import HeroFooter from './components/HeroFooter';
import ProductLineup from './components/ProductLineup';
import { desktop, mobile, PORTRAIT_RATIO } from './config/layouts';
import { useViewport } from './hooks/useViewport';
import { useSceneNavigation } from './hooks/useSceneNavigation';

export default function App() {
  const { scene, setScene, step, swipeHandlers } = useSceneNavigation();
  const [vw, vh] = useViewport();
  const layout = vw / vh < PORTRAIT_RATIO ? mobile : desktop;
  const [width, height] = layout.size;
  const scale = Math.min(vw / width, vh / height);
  // Extra horizontal room on wide screens, used to pin items to the edges.
  const edge = layout === desktop ? (vw / scale - width) / 2 : 0;

  return (
    <main
      className="fixed inset-0 h-[100dvh] cursor-pointer touch-none overflow-hidden"
      {...swipeHandlers}
      onClick={(e) => !(e.target as HTMLElement).closest('a,button,nav') && step(1)}
    >
      <h1 className="sr-only">Nitro Energy Drink</h1>
      <Navbar onNavigate={setScene} />
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width, height, transform: `translate(-50%,-50%) scale(${scale})` }}
      >
        <Showcase layout={layout} scene={scene} edge={edge} />
        <HeroFooter layout={layout} scene={scene} edge={edge} onNavigate={setScene} />
        <ProductLineup layout={layout} scene={scene} />
      </div>
    </main>
  );
}
