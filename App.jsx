import { useState } from "react";
import ModelSection from "./components/ModelSection";
import ControlPanel from "./components/ControlPanel";
import ShopSimilar from "./components/ShopSimilar";
import Particles from "./components/Particles";

export default function App() {
  const [outfit, setOutfit] = useState(null);

  return (
    <div className="min-h-screen animate-fadeIn relative">
      <Particles />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-6xl text-center font-display mb-16">
          ToneWear
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          <ModelSection />
          <ControlPanel setOutfit={setOutfit} outfit={outfit} />
        </div>

        <ShopSimilar />
      </div>
    </div>
  );
}