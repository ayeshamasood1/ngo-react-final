import { useState } from "react";

// ── Initial Data ──────────────────────────────────────────────
const initialCampaigns = [
  { id: 1, title: "Girls Education Fund", location: "Lahore", category: "Education", goal: 500000, collected: 320000, rating: 4.8, description: "Sponsoring girls from underprivileged backgrounds to complete secondary education." },
  { id: 2, title: "Rural Healthcare Drive", location: "Multan", category: "Healthcare", goal: 300000, collected: 300000, rating: 4.5, description: "Free medical camps and medicines for rural communities in South Punjab." },
  { id: 3, title: "Clean Water Project", location: "Karachi", category: "Community", goal: 200000, collected: 80000, rating: 4.2, description: "Installing water filtration units in slum areas of Karachi." },
];

// ── Helpers ───────────────────────────────────────────────────
const formatCurrency = (n) => Number(n).toLocaleString("en-PK");
const formatId = (id) => String(id).padStart(3, "0");
const truncateText = (text = "", max) => text.length > max ? text.slice(0, max) + "…" : text;
const generateStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "⭐".repeat(full) + (half ? "✨" : "") + "☆".repeat(empty);
};

const emptyForm = { title: "", location: "", category: "", goal: "", collected: "0", rating: "", description: "" };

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
            <a href="#" className={`transition-colors ${item === "Manage" ? "text-green-600 font-bold" : "text-gray-700 hover:text-green-600"}`}>
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center space-x-3">
        <button onClick={toggleDark} className="text-xl p-2 rounded-full hover:bg-gray-200 transition-colors">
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
  <footer className="bg-green-700 text-white py-10 mt-10">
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

// ── Campaign Card ─────────────────────────────────────────────
const CampaignCard = ({ c, onEdit, onDelete, onClone }) => {
  const progress = Math.min(Math.round((c.collected / c.goal) * 100), 100);
  const keys = Object.keys(c);

  return (
    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start mb-2">
        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">{c.category}</span>
        <span className="text-xs text-gray-400 font-mono">#{formatId(c.id)}</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg">{c.title}</h3>
      <p className="text-sm text-gray-500 mt-1">📍 {c.location}</p>
      <p className="text-sm text-gray-600 mt-1">{truncateText(c.description, 50)}</p>
      <div className="text-yellow-500 text-sm mt-2">
        {generateStars(c.rating)} <span className="text-gray-400">({c.rating})</span>
      </div>
      <div className="mt-3">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${progress >= 100 ? "bg-green-500" : "bg-blue-500"}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1 text-gray-500">
          <span>Rs {formatCurrency(c.collected)}</span>
          <span>Rs {formatCurrency(c.goal)}</span>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2">
        Props: {keys.length} | Has Rating: {String(c.hasOwnProperty("rating"))}
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={() => onEdit(c)} className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">✏️ Edit</button>
        <button onClick={() => onDelete(c.id)} className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors">🗑️ Delete</button>
        <button onClick={() => onClone(c.id)} className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors" title="Clone">📋</button>
      </div>
    </div>
  );
};

// ── Edit Modal ────────────────────────────────────────────────
const EditModal = ({ campaign, onClose, onSave }) => {
  const [form, setForm] = useState({ ...campaign });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, goal: Number(form.goal), collected: Number(form.collected), rating: Number(form.rating) });
  };

  const inputClass = "w-full border border-gray-300 bg-white text-gray-800 p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none";

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">✏️ Edit Campaign</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className={inputClass} required />
          <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className={inputClass} required />
          <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className={inputClass} required />
          <div className="grid grid-cols-2 gap-3">
            <input name="goal" type="number" value={form.goal} onChange={handleChange} placeholder="Goal" className="border border-gray-300 bg-white text-gray-800 p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" required />
            <input name="collected" type="number" value={form.collected} onChange={handleChange} placeholder="Collected" className="border border-gray-300 bg-white text-gray-800 p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" />
          </div>
          <input name="rating" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={handleChange} placeholder="Rating (0-5)" className={inputClass} />
          <textarea name="description" rows="2" value={form.description} onChange={handleChange} placeholder="Description" className={inputClass} />
          <div className="flex gap-3 mt-6">
            <button type="submit" className="flex-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium">Save Changes</button>
            <button type="button" onClick={onClose} className="flex-1 bg-gray-200 text-gray-700 py-2.5 rounded-lg hover:bg-gray-300 transition-colors font-medium">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Main Manage Page ──────────────────────────────────────────
export default function ManageCampaigns() {
  const [dark, setDark] = useState(false);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [idCounter, setIdCounter] = useState(4);
  const [addForm, setAddForm] = useState(emptyForm);
  const [editTarget, setEditTarget] = useState(null);   // campaign being edited
  const [adminOutput, setAdminOutput] = useState("Admin output will appear here.");

  const inputClass = "border border-gray-300 bg-white text-gray-800 p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none";

  // ── CREATE ──
  const handleAdd = (e) => {
    e.preventDefault();
    const newCampaign = {
      id: idCounter,
      title: addForm.title,
      location: addForm.location,
      category: addForm.category,
      goal: Number(addForm.goal),
      collected: Number(addForm.collected) || 0,
      rating: Number(addForm.rating) || 0,
      description: addForm.description,
    };
    setCampaigns([...campaigns, newCampaign]);   // push equivalent
    setIdCounter(idCounter + 1);
    setAddForm(emptyForm);
  };

  // ── UPDATE ──
  const handleSaveEdit = (updated) => {
    setCampaigns(campaigns.map(c => c.id === updated.id ? { ...c, ...updated } : c));  // map + Object.assign equivalent
    setEditTarget(null);
  };

  // ── DELETE ──
  const handleDelete = (id) => {
    if (!window.confirm("Delete this campaign?")) return;
    setCampaigns(campaigns.filter(c => c.id !== id));  // filter
  };

  const handleDeleteAll = () => {
    if (!window.confirm("Delete ALL campaigns?")) return;
    setCampaigns([]);
  };

  // ── CLONE ──
  const handleClone = (id) => {
    const target = campaigns.find(c => c.id === id);   // find
    if (!target) return;
    const clone = { ...target, id: idCounter, title: target.title + " (Copy)" };  // spread
    setCampaigns([...campaigns, clone]);
    setIdCounter(idCounter + 1);
  };

  // ── ADMIN ACTIONS ──
  const showSortByGoal = () => {
    setCampaigns([...campaigns].sort((a, b) => a.goal - b.goal));  // sort
    setAdminOutput("📊 Campaigns sorted by goal (ascending).");
  };

  const showTotalFunds = () => {
    const total = campaigns.reduce((sum, c) => sum + c.collected, 0);  // reduce
    setAdminOutput(
      <p className="font-bold text-green-700">💰 Total Funds: Rs {formatCurrency(total)}</p>
    );
  };

  const showStatus = () => {
    const allFunded = campaigns.every(c => c.collected >= c.goal);   // every
    const anyFunded = campaigns.some(c => c.collected >= c.goal);    // some
    setAdminOutput(
      <p>All Funded: {allFunded ? "✅" : "❌"} | Any Funded: {anyFunded ? "✅" : "❌"}</p>
    );
  };

  const showObjectDemo = () => {
    if (!campaigns.length) { setAdminOutput(<p className="text-red-500">No campaigns.</p>); return; }
    const c = campaigns[0];
    const frozen = Object.freeze({ ...c });   // Object.freeze
    setAdminOutput(
      <div className="space-y-1 text-sm">
        <p className="font-bold text-gray-800">Object Methods Demo: "{c.title}"</p>
        <p><strong>Object.keys():</strong> {Object.keys(c).join(", ")}</p>
        <p><strong>Object.values():</strong> {Object.values(c).map(v => typeof v === "string" ? truncateText(v, 20) : v).join(", ")}</p>
        <p><strong>Object.entries():</strong> {Object.entries(c).length} entries</p>
        <p><strong>Object.freeze():</strong> Frozen copy created ✅ | isFrozen: {String(Object.isFrozen(frozen))}</p>
        <p><strong>hasOwnProperty('rating'):</strong> {String(c.hasOwnProperty("rating"))}</p>
      </div>
    );
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-50 min-h-screen transition-colors duration-300">

        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />

        {/* PAGE HEADER */}
        <section className="bg-gradient-to-r from-green-600 to-emerald-700 py-12 text-white text-center">
          <h1 className="text-4xl font-extrabold">Manage Campaigns</h1>
          <p className="mt-2 text-green-100">Add, edit, delete, and clone your campaigns</p>
        </section>

        <section className="max-w-screen-xl mx-auto px-6 py-10 space-y-8">

          {/* ADD FORM */}
          <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">➕ Add New Campaign</h2>
            <form onSubmit={handleAdd}>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "title",     placeholder: "Campaign Title",          type: "text" },
                  { name: "location",  placeholder: "Location",                type: "text" },
                  { name: "category",  placeholder: "Category (e.g. Education)", type: "text" },
                  { name: "goal",      placeholder: "Goal Amount",             type: "number" },
                  { name: "collected", placeholder: "Collected Amount",        type: "number" },
                  { name: "rating",    placeholder: "Rating (0–5)",            type: "number", step: "0.1", min: "0", max: "5" },
                ].map(({ name, placeholder, type, ...rest }) => (
                  <input
                    key={name}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={addForm[name]}
                    onChange={(e) => setAddForm({ ...addForm, [e.target.name]: e.target.value })}
                    className={inputClass}
                    required={["title", "location", "category", "goal"].includes(name)}
                    {...rest}
                  />
                ))}
              </div>
              <textarea
                name="description"
                placeholder="Campaign description..."
                rows="2"
                value={addForm.description}
                onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                className={`${inputClass} w-full mt-4`}
              />
              <button type="submit" className="bg-green-600 text-white px-6 py-2.5 rounded-lg mt-4 hover:bg-green-700 transition-colors font-medium">
                Add Campaign
              </button>
            </form>
          </div>

          {/* CAMPAIGN GRID */}
          <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">📋 Campaign List</h2>
            {campaigns.length === 0 ? (
              <p className="text-center col-span-3 text-gray-500 py-10">No campaigns yet. Add one above!</p>
            ) : (
              <div className="grid md:grid-cols-3 gap-5">
                {campaigns.map((c) => (
                  <CampaignCard
                    key={c.id}
                    c={c}
                    onEdit={(c) => setEditTarget(c)}
                    onDelete={handleDelete}
                    onClone={handleClone}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ADMIN ACTIONS */}
          <div className="bg-white p-6 shadow-lg rounded-xl border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">⚙️ Admin Actions</h2>
            <div className="flex flex-wrap gap-2">
              <button onClick={showSortByGoal} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">📊 Sort by Goal</button>
              <button onClick={showTotalFunds}  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">💰 Total Funds</button>
              <button onClick={showStatus}      className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">📈 Check Status</button>
              <button onClick={showObjectDemo}  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">🔧 Object Methods</button>
              <button onClick={handleDeleteAll} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors">🗑️ Delete All</button>
            </div>
            <div className="bg-gray-50 p-4 mt-4 rounded-lg text-sm text-gray-700 transition-colors">
              {adminOutput}
            </div>
          </div>

        </section>

        {/* EDIT MODAL */}
        {editTarget && (
          <EditModal
            campaign={editTarget}
            onClose={() => setEditTarget(null)}
            onSave={handleSaveEdit}
          />
        )}

        <Footer />
      </div>
    </div>
  );
}
