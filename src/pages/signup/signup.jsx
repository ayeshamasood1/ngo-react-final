import { useState } from "react";

// ── Navbar ──────────────────────────────────────────────────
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
            <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center space-x-3">
        <button
          onClick={toggleDark}
          className="text-xl p-2 rounded-full hover:bg-gray-200 transition-colors"
          title="Toggle Theme"
        >
          {dark ? "☀️" : "🌙"}
        </button>
        <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">
          Sign In
        </a>
      </div>
    </div>
  </nav>
);

// ── Footer ──────────────────────────────────────────────────
const Footer = () => (
  <footer className="bg-green-700 text-white py-10">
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

// ── Main SignUp Page ─────────────────────────────────────────
export default function SignUp() {
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("❌ Passwords do not match.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", password: "", confirmPassword: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass =
    "w-full p-2.5 border border-gray-300 bg-white text-gray-800 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none";

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-50 min-h-screen transition-colors duration-300 flex flex-col">

        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />

        {/* SIGN UP SECTION */}
        <section className="flex-1 flex items-center justify-center px-4 py-10">
          <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">

            {/* Header */}
            <div className="text-center mb-8">
              <div className="text-5xl mb-3">🤝</div>
              <h1 className="text-2xl font-bold text-green-700">Create Account</h1>
              <p className="text-gray-500 text-sm mt-1">Join our community today</p>
            </div>

            {/* Success message */}
            {submitted && (
              <div className="mb-5 bg-green-50 border border-green-300 text-green-700 rounded-lg px-4 py-3 text-sm font-medium text-center">
                ✅ Account created successfully! Welcome aboard.
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="mb-5 bg-red-50 border border-red-300 text-red-600 rounded-lg px-4 py-3 text-sm font-medium text-center">
                {error}
              </div>
            )}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white p-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium mt-2"
              >
                Sign Up
              </button>
            </form>

            <p className="mt-5 text-center text-gray-500 text-sm">
              Already have an account?{" "}
              <a href="#" className="text-green-600 hover:underline font-medium">
                Sign In
              </a>
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
