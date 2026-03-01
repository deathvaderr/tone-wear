import { useState } from "react";

export default function ControlPanel({ setOutfit, outfit }) {
  const [style, setStyle] = useState("Old Money");
  const [budget, setBudget] = useState(5000);

  const styles = {
    "Old Money": ["Linen Blazer", "Pleated Trousers", "Leather Loafers"],
    "Streetwear": ["Oversized Hoodie", "Cargo Pants", "High-top Sneakers"],
    "Minimal": ["Plain Tee", "Slim Jeans", "White Sneakers"],
    "Sporty": ["Athletic Jacket", "Joggers", "Running Shoes"],
  };

  const generate = () => {
    setOutfit(styles[style]);
  };

  return (
    <div className="glass flex-1 p-8 rounded-2xl space-y-6 shadow-2xl">
      <select
        onChange={(e) => setStyle(e.target.value)}
        className="w-full bg-black/40 p-3 rounded-lg"
      >
        {Object.keys(styles).map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <div>
        <label className="text-sm text-gray-400">
          Budget: ₹{budget}
        </label>
        <input
          type="range"
          min="1000"
          max="20000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full accent-[#d6b48a]"
        />
      </div>

      <button
        onClick={generate}
        className="w-full py-3 rounded-xl font-semibold tracking-wide text-black
                   bg-gradient-to-r from-[#d6b48a] to-white
                   hover:scale-105 transition-all duration-300"
      >
        Generate Outfit
      </button>

      {outfit && (
        <div className="space-y-2 text-gray-300 transition-opacity duration-500">
          <p><strong>Top:</strong> {outfit[0]}</p>
          <p><strong>Bottom:</strong> {outfit[1]}</p>
          <p><strong>Shoes:</strong> {outfit[2]}</p>
        </div>
      )}
    </div>
  );
}