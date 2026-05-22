import { useState } from "react";

const timeline = [
  { year: "2015", text: "Founded our NGO with a mission to help underprivileged communities." },
  { year: "2017", text: "First community clean water project completed." },
  { year: "2020", text: "Expanded services to three new regions across Pakistan." },
  { year: "2024", text: "Launched digital campaign management platform." },
];

const testimonials = [
  { quote: "Thanks to this NGO, I have completed my education and now I am helping others.", author: "Ali, Volunteer" },
  { quote: "They helped me get proper schooling when I had no resources. Forever grateful!", author: "Sara, Beneficiary" },
];

const faqs = [
  { question: "How can I volunteer?", answer: "Fill out our contact form or join one of our upcoming community projects." },
  { question: "How can I donate?", answer: "Donations can be made via our secure online form or through direct bank transfer." },
  { question: "Where do you operate?", answer: "We currently operate across Multan, Lahore, and Karachi with plans for further expansion." },
];

const team = [
  { emoji: "👩‍💼", name: "Ayesha Masood", role: "Founder & Director" },
  { emoji: "👨‍💼", name: "Nadir Latif Butt", role: "Project Manager" },
  { emoji: "👩‍🏫", name: "Iqra Tanveer", role: "Community Coordinator" },
];

const stats = [
  { value: "1000+", label: "Children Educated" },
  { value: "50+", label: "Projects Completed" },
  { value: "200+", label: "Volunteers Engaged" },
];

// ── Accordion Item ──────────────────────────────────────────
const AccordionItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-4 font-bold bg-green-50 hover:bg-green-100 focus:outline-none text-gray-800 transition-colors flex justify-between items-center"
      >
        {question}
        <span className="text-green-600 text-lg">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="p-4 bg-white text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
};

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
              className={`transition-colors ${item === "About" ? "text-green-600 font-bold" : "text-gray-700 hover:text-green-600"}`}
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

// ── Main About Page ─────────────────────────────────────────
export default function About() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gray-50 text-gray-800 min-h-screen transition-colors duration-300">

        <Navbar dark={dark} toggleDark={() => setDark(!dark)} />

        {/* HERO BANNER */}
        <section className="bg-gradient-to-r from-green-600 to-emerald-700 py-16 text-white text-center">
          <h1 className="text-4xl font-extrabold">About Us</h1>
          <p className="mt-2 text-green-100 max-w-2xl mx-auto">
            Learn about our journey, mission, and the people behind Shajar Hope Alliance.
          </p>
        </section>

        <main className="max-w-screen-xl mx-auto p-6 space-y-16">

          {/* TIMELINE */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700">Our Journey</h2>
            <div className="relative border-l-2 border-green-300 ml-4">
              {timeline.map(({ year, text }) => (
                <div key={year} className="mb-8 ml-6">
                  <span className="bg-green-600 text-white rounded-full px-3 py-1 text-sm font-bold">{year}</span>
                  <p className="mt-2 text-gray-700">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700">What People Say</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map(({ quote, author }) => (
                <div
                  key={author}
                  className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <p className="italic text-gray-600">"{quote}"</p>
                  <p className="mt-4 font-bold text-green-600">– {author}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ ACCORDION */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} {...faq} />
              ))}
            </div>
          </section>

          {/* TEAM */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700">Meet Our Team</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {team.map(({ emoji, name, role }) => (
                <div
                  key={name}
                  className="bg-white shadow-lg rounded-xl p-6 text-center border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                    {emoji}
                  </div>
                  <h3 className="font-bold text-lg text-gray-800">{name}</h3>
                  <p className="text-green-600">{role}</p>
                </div>
              ))}
            </div>
          </section>

          {/* STATISTICS */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700">Our Impact</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-xl shadow-lg border border-green-200"
                >
                  <p className="text-5xl font-extrabold text-green-700">{value}</p>
                  <p className="mt-2 text-gray-600 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </div>
  );
}
