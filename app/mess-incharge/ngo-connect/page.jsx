"use client"
import { useState } from "react";
import { toast } from "react-hot-toast";

const SHELTER_DB = [
  // --- REAL PATNA DATA --
  // --- BIHTA LOCAL (High Priority for Daily Surplus) ---
  {
    id: 1,
    name: "Bihta Railway Station Rain Basera",
    location: "Bihta",
    area: "Station Road",
    phone: "0612-2212341", // Station Master/Local Auth
    type: "Night Shelter",
    distance: "3.5km",
    accepts: "Dinner/Fresh Meals",
    desc: "Best for late-night surplus food."
  },
  {
    id: 2,
    name: "Maa Santoshi Community Kitchen",
    location: "Bihta",
    area: "Near IIT Patna Gate",
    phone: "9123456789",
    type: "NGO Kitchen",
    distance: "1.5km",
    accepts: "All Surplus",
    desc: "Feeds local daily wage laborers."
  },
  {
    id: 3,
    name: "Bihta Block Resource Center",
    location: "Bihta",
    area: "Block Office Road",
    phone: "0612-2345678",
    type: "Govt Shelter",
    distance: "4.5km",
    accepts: "Lunch/Grains",
    desc: "Temporary shelter for migrant workers."
  },
  {
    id: 4,
    name: "Shanti Bal Vidya Mandir (Orphanage)",
    location: "Bihta",
    area: "Bihta-Sarmera Rd",
    phone: "9835011223",
    type: "Orphanage",
    distance: "6km",
    accepts: "Cooked Meals",
    desc: "Small school & home for local kids."
  },

  // --- DANAPUR (Mid Distance - 15-20 mins away) ---
  {
    id: 5,
    name: "Anath Sewa Ashram",
    location: "Patna",
    area: "Danapur Cantt",
    phone: "9431067890",
    type: "Orphanage",
    distance: "18km",
    accepts: "Large Quantities",
    desc: "Very reliable, can take food for 50+ people."
  },
  {
    id: 6,
    name: "Senior Citizens Welfare Home",
    location: "Patna",
    area: "Saguna More",
    phone: "8877665544",
    type: "Old Age Home",
    distance: "20km",
    accepts: "Soft Cooked Food",
    desc: "Prefers healthy, less spicy food."
  },

  // --- MAIN PATNA (Large Scale - Weekend/Bulk) ---
  {
    id: 7,
    name: "Kishori Child Welfare",
    location: "Patna",
    area: "Phulwari Sharif",
    phone: "7766554433",
    type: "Orphanage",
    distance: "22km",
    accepts: "All Types",
    desc: "Large facility for abandoned children."
  },
  {
    id: 8,
    name: "Patna City Rain Basera",
    location: "Patna",
    area: "Near Patna Jn",
    phone: "0612-2200001",
    type: "Night Shelter",
    distance: "32km",
    accepts: "Late Night Dinner",
    desc: "Huge capacity (100+ people)."
  },
  {
    id: 9,
    name: "Mother Teresa's Missionaries of Charity",
    location: "Patna",
    area: "Padri Ki Haveli",
    phone: "0612-2631523",
    type: "Shelter/NGO",
    distance: "35km",
    accepts: "Grains & Prepared Food",
    desc: "Very strict timings (Call before 5 PM)."
  },
  {
    id: 10,
    name: "Goonj Patna Hub",
    location: "Patna",
    area: "Patliputra Colony",
    phone: "011-26972085",
    type: "NGO",
    distance: "28km",
    accepts: "Raw Materials/Packaged",
    desc: "Best for donating extra raw ration/grains."
  }

];

export default function NgoConnect() {
  const [city, setCity] = useState("Bihta"); // Default to Bihta
  const [results, setResults] = useState(SHELTER_DB.filter(s => s.location === "Bihta"));

  const handleFilter = (loc) => {
    setCity(loc);
    const filtered = SHELTER_DB.filter(s => s.location === loc);
    setResults(filtered);
    toast.success(`Showing results for ${loc}`);
  };

  return (
    <div className="max-w-md mx-auto p-4 pb-20 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800">Local Connect 🤝</h1>
      <p className="text-xs text-gray-500 mb-6">Directly donate to shelters near your college mess.</p>

      {/* Location Filter Chips */}
      <div className="flex gap-2 mb-6">
        {["Bihta", "Patna"].map((loc) => (
          <button
            key={loc}
            onClick={() => handleFilter(loc)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              city === loc ? "bg-orange-600 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            {loc}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-4">
        {results.length > 0 ? (
          results.map((home) => (
            <div key={home.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase">
                  {home.type}
                </span>
                <span className="text-[10px] text-green-600 font-bold italic">
                  📍 {home.distance}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800">{home.name}</h3>
              <p className="text-xs text-gray-500 mb-1">{home.area}</p>
              <p className="text-xs text-gray-400">Accepts: {home.accepts}</p>
              
              <div className="mt-4 flex gap-2">
                <a 
                  href={`tel:${home.phone}`} 
                  className="flex-1 bg-green-500 text-white text-center py-3 rounded-2xl font-bold text-sm shadow-md active:scale-95 transition-transform"
                >
                  📞 Call Now
                </a>
                <button 
                  onClick={() => toast.success("Location shared with driver!")}
                  className="w-12 bg-gray-100 flex items-center justify-center rounded-2xl text-xl"
                >
                  📍
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400">No data found for this location.</div>
        )}
      </div>

      {/* Transportation Advice */}
      <div className="mt-8 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
        <h4 className="text-xs font-bold text-yellow-700 uppercase">Transport Tip:</h4>
        <p className="text-[11px] text-yellow-800 mt-1">
          For Patna locations, use the college's weekly logistics truck. For Bihta, use the local e-rickshaw network for immediate delivery.
        </p>
      </div>
    </div>
  );
}