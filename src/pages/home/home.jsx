import { useState, useEffect } from "react";

// ── Sample Campaign Data (replace with your actual data source) ──
const initialCampaigns = [
  { id: 1, title: "Girls Education Fund", location: "Lahore", category: "Education", goal: 500000, collected: 320000, rating: 4.8, description: "Sponsoring girls from underprivileged backgrounds to complete secondary education in Punjab." },
  { id: 2, title: "Rural Healthcare Drive", location: "Multan", category: "Healthcare", goal: 300000, collected: 300000, rating: 4.5, description: "Free medical camps and medicines for rural communities in South Punjab." },
  { id: 3, title: "Clean Water Project", location: "Karachi", category: "Community", goal: 200000, collected: 80000, rating: 4.2, description: "Installing water filtration units in slum areas of Karachi for clean drinking water." },
  { id: 4, title: "Scholarship Program", location: "Lahore", category: "Education", goal: 400000, collected: 400000, rating: 4.9, description: "Merit-based scholarships for bright students from low-income families across Lahore." },
  { id: 5, title: "Mobile Health Unit", location: "Multan", category: "Healthcare", goal: 350000, collected: 200000, rating: 4.3, description: "Mobile medical van serving 10 villages monthly in Southern Punjab." },
  { id: 6, title: "Tech Skills for Youth", location: "Karachi", category: "Skills", goal: 150000, collected: 60000, rating: 4.1, description: "Free coding and digital literacy workshops for unemployed youth in Karachi." },
];

// ── Helpers ──────────────────────────────────────────────────
const formatCurrency = (n) => Number(n).toLocaleString("en-PK");
const formatId = (id) => String(id).padStart(3, "0");
const truncateText = (text, max) => text.length > max ? text.slice(0, max) + "…" : text;
const generateStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "⭐".repeat(full) + (half ? "✨" : "") + "☆".repeat(empty);
};

// ── Filter/Search Functions ───────────────────────────────────
const filterByLocation = (list, loc) => list.filter(c => c.location.toLowerCase().includes(loc));
const filterByGoalRange = (list, range) =>
  range === "high" ? list.filter(c => c.goal >= 300000) : list.filter(c => c.goal < 300000);
const filterByFundingStatus = (list, status) =>
  status === "funded" ? list.filter(c => c.collected >= c.goal) : list.filter(c => c.collected >= c.goal / 2 && c.collected < c.goal);
const sortByGoal = (list) => [...list].sort((a, b) => a.goal - b.goal);
const getTopRated = (list) => [...list].sort((a, b) => b.rating - a.rating);
const getRecentlyAdded = (list) => [...list].sort((a, b) => b.id - a.id);
const searchByTitle = (list, q) =>
  list.filter(c =>
    c.title.toLowerCase().includes(q.toLowerCase()) ||
    c.location.toLowerCase().includes(q.toLowerCase()) ||
    c.category.toLowerCase().includes(q.toLowerCase())
  );
const getTotalCollected = (list) => list.reduce((sum, c) => sum + c.collected, 0);
const getTotalGoal = (list) => list.reduce((sum, c) => sum + c.goal, 0);
const areAllFunded = (list) => list.every(c => c.collected >= c.goal);
const isAnyFunded = (list) => list.some(c => c.collected >= c.goal);

const FILTER_BUTTONS = [
  { key: "all",       label: "All" },
  { key: "multan",    label: "📍 Multan" },
  { key: "lahore",    label: "📍 Lahore" },
  { key: "karachi",   label: "📍 Karachi" },
  { key: "high",      label: "⬆ High Goal" },
  { key: "low",       label: "⬇ Low Goal" },
  { key: "funded",    label: "✅ Fully Funded" },
  { key: "half",      label: "🔄 Half Funded" },
  { key: "sort_goal", label: "📊 Sort by Goal" },
  { key: "top_rated", label: "⭐ Top Rated" },
  { key: "recent",    label: "🕐 Recently Added" },
];

// ── Campaign Card ─────────────────────────────────────────────
const CampaignCard = ({ c }) => {
  const progress = Math.min(Math.round((c.collected / c.goal) * 100), 100);
  const barColor =
    progress >= 100 ? "bg-green-500" : progress >= 50 ? "bg-blue-500" : "bg-yellow-500";
  const pctColor = progress >= 100 ? "text-green-600" : "text-blue-600";

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">{c.category}</span>
        <span className="text-xs text-gray-400 font-mono">#{formatId(c.id)}</span>
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">{c.title}</h3>
      <p className="text-sm text-gray-500 mb-2">📍 {c.location}</p>
      <p className="text-sm text-gray-600 mb-3">{truncateText(c.description, 70)}</p>
      <div className="text-yellow-500 text-sm mb-3">
        {generateStars(c.rating)} <span className="text-gray-400">({c.rating})</span>
      </div>
      <div className="mb-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Progress</span>
          <span className={`font-semibold ${pctColor}`}>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className={`h-2.5 rounded-full transition-all duration-700 ${barColor}`} style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="flex justify-between text-sm mt-3 pt-3 border-t border-gray-100">
        <span className="text-gray-500">Goal: Rs {formatCurrency(c.goal)}</span>
        <span className="text-green-600 font-semibold">Rs {formatCurrency(c.collected)}</span>
      </div>
    </div>
  );
};

// ── Navbar ────────────────────────────────────────────────────
const Navbar = ({ dark, toggleDark }) => (
  <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
    <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
      <div className="flex items-center space-x-2">
        <span className="text-2xl">🤝</span>
        <span className="text-xl font-bold text-green-700">Shajar Hope Alliance</span>
      </div>
      <ul className="hidden md:flex space-x-6 font-medium">
        {["Home", "About", "Contact", "Manage"].map((item) => (
          <li key={item}>
            <a href="#" className={`transition-colors ${item === "Home" ? "text-green-600 font-bold" : "text-gray-700 hover:text-green-600"}`}>
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center space-x-3">
        <button onClick={toggleDark} className="text-xl p-2 rounded-full hover:bg-gray-200 transition-colors" title="Toggle Theme">
          {dark ? "☀️" : "🌙"}
        </button>
        <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">Sign In</a>
        <a href="#" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">Sign Up</a>
      </div>
    </div>
  </nav>
);

// ── Footer ────────────────────────────────────────────────────
const Footer = () => (
  <footer className="bg-green-700 text-white py-10 transition-colors duration-300">
    <div className="max-w-screen-xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-3">Shajar Hope Alliance</h3>
          <p className="text-green-100">Empowering education through generosity. Together we build a brighter future.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-green-100">
            {["Home", "About Us", "Contact", "Manage Campaigns"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Contact Info</h3>
          <ul className="space-y-2 text-green-100">
            <li>📧 info@shajarhope.org</li>
            <li>📞 +92 300 0000000</li>
            <li>📍 Lahore, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-green-600 mt-8 pt-6 text-center text-green-100 text-sm">
        © 2026 Shajar Hope Alliance. All rights reserved.
      </div>
    </div>
  </footer>
);

// ── Main Home Page ────────────────────────────────────────────
export default function Home() {
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [currentFilter, setCurrentFilter] = useState("all");
  const [outputMsg, setOutputMsg] = useState("Click a button above to see results here.");

  // Compute displayed campaigns whenever search or filter changes
  const getFiltered = () => {
    let list = [...initialCampaigns];

    switch (currentFilter) {
      case "multan":    list = filterByLocation(list, "multan"); break;
      case "lahore":    list = filterByLocation(list, "lahore"); break;
      case "karachi":   list = filterByLocation(list, "karachi"); break;
      case "high":      list = filterByGoalRange(list, "high"); break;
      case "low":       list = filterByGoalRange(list, "low"); break;
      case "funded":    list = filterByFundingStatus(list, "funded"); break;
      case "half":      list = filterByFundingStatus(list, "half"); break;
      case "sort_goal": list = sortByGoal(list); break;
      case "top_rated": list = getTopRated(list); break;
      case "recent":    list = getRecentlyAdded(list); break;
      default: break;
    }

    if (search.trim()) list = searchByTitle(list, search);
    return list;
  };

  const filtered = getFiltered();

  // ── Output box actions ──
  const showTotalFunds = () => {
    const total = getTotalCollected(initialCampaigns);
    const totalGoal = getTotalGoal(initialCampaigns);
    setOutputMsg(
      <div className="flex items-center gap-3">
        <span className="text-2xl">💰</span>
        <div>
          <p className="font-bold text-green-700">Total Funds Collected: Rs {formatCurrency(total)}</p>
          <p className="text-sm text-gray-500">Out of Rs {formatCurrency(totalGoal)} total goal</p>
        </div>
      </div>
    );
  };

  const showFindCampaign = () => {
    const found = search.trim()
      ? initialCampaigns.find(c => c.title.toLowerCase().includes(search.toLowerCase()))
      : initialCampaigns.find(c => c.id === 1);

    if (found) {
      setOutputMsg(
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔍</span>
          <div>
            <p className="font-bold text-green-700">Found: {found.title}</p>
            <p className="text-sm text-gray-500">Location: {found.location} | Goal: Rs {formatCurrency(found.goal)}</p>
          </div>
        </div>
      );
    } else {
      setOutputMsg(<p className="text-red-500">❌ No campaign found.</p>);
    }
  };

  const showCheckStatus = () => {
    const allFunded = areAllFunded(initialCampaigns);
    const anyFunded = isAnyFunded(initialCampaigns);
    setOutputMsg(
      <div className="flex items-center gap-3">
        <span className="text-2xl">📊</span>
        <div>
          <p className="font-bold text-gray-800">Funding Status Check</p>
          <p className={`text-sm ${allFunded ? "text-green-600" : "text-red-500"}`}>
            All fully funded: {allFunded ? "✅ Yes" : "❌ No"}
          </p>
          <p className={`text-sm ${anyFunded ? "text-green-600" : "text-red-500"}`}>
            At least one funded: {anyFunded ? "✅ Yes" : "❌ No"}
          </p>
        </div>
      </div>
    );
  };

  const btnBase = "px-4 py-1.5 rounded-full text-sm font-medium transition-all";
  const filterBtnClass = (key) =>
    `${btnBase} ${currentFilter === key
      ? "bg-green-700 text-white ring-2 ring-green-400 ring-offset-2"
      : "bg-green-600 text-white hover:bg-green-700"}`;

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-50 text-gray-800 min-h-screen transition-colors duration-300">

        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />

        {/* HERO */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20 transition-colors duration-300">
          <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 items-center gap-10 px-6">
            <div>
              <span className="bg-green-100 text-green-700 text-sm px-4 py-1 rounded-full font-medium">🌱 Making a Difference</span>
              <h1 className="text-5xl font-extrabold mt-4 text-gray-900 leading-tight">
                Empowering Her <span className="text-green-600">Bright Future</span>
              </h1>
              <p className="text-gray-600 mt-4 text-lg">
                A centralized platform connecting donors with students. Support education, healthcare, and community development across Pakistan.
              </p>
              <div className="mt-6 flex gap-3">
                <a href="#" className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-medium">Start a Campaign</a>
                <a href="#" className="border-2 border-green-600 text-green-700 px-6 py-3 rounded-xl hover:bg-green-50 transition-colors font-medium">Learn More</a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="text-9xl drop-shadow-2xl">🤝</div>
            </div>
          </div>
        </section>

        {/* SEARCH + FILTER */}
        <section className="py-10 bg-white border-b border-gray-200 transition-colors duration-300">
          <div className="max-w-screen-xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Explore Campaigns</h2>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/2 mx-auto block border border-gray-300 bg-white text-gray-800 p-3 rounded-xl mb-6 focus:ring-2 focus:ring-green-400 focus:outline-none transition-colors"
              placeholder="🔍 Search by name, location, or category..."
            />
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {FILTER_BUTTONS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setCurrentFilter(key)}
                  className={filterBtnClass(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={showTotalFunds} className={`${btnBase} bg-green-600 text-white hover:bg-green-700`}>💰 Total Funds</button>
              <button onClick={showFindCampaign} className={`${btnBase} bg-green-600 text-white hover:bg-green-700`}>🔍 Find Campaign</button>
              <button onClick={showCheckStatus} className={`${btnBase} bg-green-600 text-white hover:bg-green-700`}>📊 Check Status</button>
            </div>
          </div>
        </section>

        {/* CAMPAIGNS GRID */}
        <section className="py-16 bg-gray-50 transition-colors duration-300">
          <h2 className="text-center text-3xl font-bold mb-10 text-gray-800">Active Campaigns</h2>
          <div className="max-w-screen-xl mx-auto grid md:grid-cols-3 gap-6 px-6">
            {filtered.length ? (
              filtered.map((c) => <CampaignCard key={c.id} c={c} />)
            ) : (
              <p className="text-center col-span-3 text-gray-500 py-10 text-lg">
                No campaigns found matching your criteria.
              </p>
            )}
          </div>
        </section>

        {/* OUTPUT BOX */}
        <div className="max-w-screen-xl mx-auto px-6 mb-10">
          <h2 className="text-xl font-bold mb-3 text-gray-800">System Messages</h2>
          <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 text-sm text-gray-600 transition-colors">
            {outputMsg}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
