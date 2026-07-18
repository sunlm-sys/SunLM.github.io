import { AnimatePresence } from "framer-motion";
import { useDateStore, STEPS } from "@/store/dateStore";
import ProgressHeader from "@/components/ProgressHeader";
import CoverPage from "@/pages/CoverPage";
import IntroPage from "@/pages/IntroPage";
import AcceptPage from "@/pages/AcceptPage";
import FoodPage from "@/pages/FoodPage";
import FoodOtherPage from "@/pages/FoodOtherPage";
import LocationPage from "@/pages/LocationPage";
import LocationOtherPage from "@/pages/LocationOtherPage";
import DetailsPage from "@/pages/DetailsPage";

const pages: Record<number, () => JSX.Element> = {
  [STEPS.COVER]: () => <CoverPage />,
  [STEPS.INTRO]: () => <IntroPage />,
  [STEPS.ACCEPT]: () => <AcceptPage />,
  [STEPS.FOOD]: () => <FoodPage />,
  [STEPS.FOOD_OTHER]: () => <FoodOtherPage />,
  [STEPS.LOCATION]: () => <LocationPage />,
  [STEPS.LOCATION_OTHER]: () => <LocationOtherPage />,
  [STEPS.DETAILS]: () => <DetailsPage />,
};

export default function App() {
  const currentStep = useDateStore((s) => s.currentStep);
  const CurrentPage = pages[currentStep] ?? pages[STEPS.COVER];

  return (
    <div className="relative min-h-screen w-full no-select">
      <div className="top-glow" />
      <ProgressHeader />
      <main className="relative">
        <AnimatePresence mode="wait">
          <CurrentPage key={currentStep} />
        </AnimatePresence>
      </main>
    </div>
  );
}
