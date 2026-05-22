import { useState } from "react";

const contactInfo = [
  { emoji: "📧", title: "Email", detail: "info@shajarhope.org" },
  { emoji: "📞", title: "Phone", detail: "+92 300 0000000" },
  { emoji: "📍", title: "Address", detail: "Lahore, Pakistan" },
  { emoji: "🕐", title: "Working Hours", detail: "Mon - Fri: 9 AM - 5 PM" },
];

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
            <a
              href="#"
              className={`transition-colors ${item === "Contact" ? "text-green-600 font-bold" : "text-gray-700 hover:text-green-600"}`}
            >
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
        <a href="#" className="text-gray-700 hover:text-green-600 transition-colors">Sign In</a>
        <a href="#" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">Sign Up</a>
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

// ── Main Contact Page ────────────────────────────────────────
export default function Contact() {
  const [dark, setDark] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full p-2.5 border border-gray-300 bg-white text-gray-800 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none";

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-50 text-gray-800 min-h-screen transition-colors duration-300">

        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />

        {/* HERO */}
        <section className="bg-gradient-to-r from-green-600 to-emerald-700 py-16 text-white text-center">
          <h1 className="text-4xl font-extrabold">Get In Touch</h1>
          <p className="mt-2 text-green-100 max-w-2xl mx-auto">
            Have questions or want to join our cause? Reach out through the form below.
          </p>
        </section>

        {/* CONTACT SECTION */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6 md:flex md:items-start md:gap-10">

            {/* Contact Form */}
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-green-700 mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-5 bg-green-50 border border-green-300 text-green-700 rounded-lg px-4 py-3 text-sm font-medium">
                  ✅ Message sent! We'll get back to you soon.
                </div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Subject"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Message</label>
                  <textarea
                    rows="4"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your message..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info Cards */}
            <div className="flex-1 flex flex-col justify-start space-y-5 mt-10 md:mt-0">
              {contactInfo.map(({ emoji, title, detail }) => (
                <div
                  key={title}
                  className="bg-white p-6 rounded-2xl shadow-xl text-center border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  <div className="text-3xl mb-2">{emoji}</div>
                  <h3 className="font-bold text-green-700 text-lg">{title}</h3>
                  <p className="text-gray-600 mt-1">{detail}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
