import React from 'react';

// InsightFlow AI - Modern, Attractive, Premium Landing Page
export default function InsightFlowLanding() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* TOP NAV */}
      <header className="backdrop-blur-md bg-white/70 sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">IF</div>
            <h1 className="text-2xl font-semibold tracking-tight">InsightFlow AI</h1>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            <a href="#overview" className="hover:text-indigo-600 transition">Overview</a>
            <a href="#features" className="hover:text-indigo-600 transition">Features</a>
            <a href="#tech" className="hover:text-indigo-600 transition">Technology</a>
            <a href="#vision" className="hover:text-indigo-600 transition">Vision</a>
            <a href="#contact" className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-lg hover:scale-105 transition">Get Started</a>
          </nav>
        </div>
      </header>


      {/* HERO SECTION */}
      <section id="overview" className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT TEXT */}
        <div className="animate-fadeInUp">
          <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
            Your <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">AI Productivity Engine</span> for the Future.
          </h2>
          <p className="mt-5 text-gray-700 text-lg leading-relaxed">
            InsightFlow AI brings clarity to your digital life — summarizing your information, organizing tasks, and optimizing your workflow with intelligent automation.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-xl hover:scale-105 transition">Join Waitlist</button>
            <button className="px-6 py-3 border border-indigo-500 text-indigo-600 rounded-xl hover:bg-indigo-50 transition">Watch Demo</button>
          </div>
        </div>

        {/* RIGHT VISUAL CARD */}
        <div className="bg-gray-100 rounded-3xl p-10 shadow-inner border animate-fadeInUp delay-200">
          <h3 className="text-xl font-semibold text-center">"Your intelligent partner for everyday productivity."</h3>
          <div className="mt-6 h-48 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-2xl opacity-80 blur-md"></div>
        </div>
      </section>


      {/* FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">What InsightFlow Will Offer</h3>
        <p className="text-center mt-3 text-gray-600">A future-ready ecosystem designed to simplify how you work.</p>

        <div className="mt-12 grid md:grid-cols-3 gap-10">
          {/* Feature Card */}
          <div className="p-8 bg-white border rounded-2xl shadow-lg hover:shadow-2xl transition">
            <div className="w-12 h-12 bg-indigo-600 text-white flex items-center justify-center rounded-xl mb-4 text-lg font-bold">A</div>
            <h4 className="font-semibold text-xl">AI-Powered Summaries</h4>
            <p className="text-gray-700 mt-2">Instantly convert long emails, PDFs, or notes into clean, actionable summaries.</p>
          </div>

          <div className="p-8 bg-white border rounded-2xl shadow-lg hover:shadow-2xl transition">
            <div className="w-12 h-12 bg-purple-600 text-white flex items-center justify-center rounded-xl mb-4 text-lg font-bold">T</div>
            <h4 className="font-semibold text-xl">Task Automation</h4>
            <p className="text-gray-700 mt-2">InsightFlow identifies tasks & deadlines and organizes them into a smart dashboard.</p>
          </div>

          <div className="p-8 bg-white border rounded-2xl shadow-lg hover:shadow-2xl transition">
            <div className="w-12 h-12 bg-pink-600 text-white flex items-center justify-center rounded-xl mb-4 text-lg font-bold">D</div>
            <h4 className="font-semibold text-xl">Daily Flow Engine</h4>
            <p className="text-gray-700 mt-2">Plan your day with AI suggestions, focus modes, and productivity insights.</p>
          </div>
        </div>
      </section>


      {/* TECHNOLOGY SECTION */}
      <section id="tech" className="max-w-7xl mx-auto px-6 py-20 bg-gray-50 rounded-3xl border shadow-inner">
        <h3 className="text-3xl font-bold">Powered by Adaptive Intelligence</h3>
        <p className="mt-4 text-gray-700 max-w-3xl">InsightFlow learns your patterns, preferences, work style and adapts its recommendations to match how **you** work — not the other way around.</p>

        <ul className="mt-6 grid md:grid-cols-2 gap-4 text-gray-700 list-disc ml-6">
          <li>Context-aware reasoning & prioritization</li>
          <li>Smart task prediction engine</li>
          <li>Local-first privacy architecture</li>
          <li>Deep productivity tool integrations</li>
        </ul>
      </section>


      {/* VISION SECTION */}
      <section id="vision" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold">Our Long-term Vision</h3>
        <p className="mt-4 text-gray-700 max-w-3xl">InsightFlow will evolve into a fully autonomous productivity ecosystem—anticipating your needs, organizing your world, and ensuring you stay focused on what truly matters. A future where productivity is effortless.</p>
      </section>


      {/* CONTACT / CTA */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl shadow-xl text-white text-center">
        <h3 className="text-3xl font-bold">Be Part of the Future</h3>
        <p className="mt-3 text-white/80 max-w-2xl mx-auto">Sign up to receive updates and early access when InsightFlow AI launches.</p>
        <button className="mt-8 px-8 py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow-xl hover:scale-105 transition">Join Waitlist</button>
      </section>


      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm">
        InsightFlow AI © Future Productivity Platform • All Rights Reserved
      </footer>

    </div>
  );
}
