export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl">CodeGuard</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors">
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          For Technical Recruiters &amp; Hiring Managers
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Detect Copied Code in<br />
          <span className="text-[#58a6ff]">Technical Interviews</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Scan candidate code submissions against GitHub, Stack Overflow, and coding challenge sites. Get similarity scores and source links in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md text-base hover:bg-[#79b8ff] transition-colors">
            Start for $13/mo
          </a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            Learn More
          </a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["GitHub Scan", "Stack Overflow", "LeetCode & HackerRank", "Similarity Scores", "Source Links", "Instant Results"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>

        {/* Mock result card */}
        <div className="mt-16 bg-[#161b22] border border-[#21262d] rounded-xl p-6 text-left max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white font-semibold">submission_fizzbuzz.py</span>
            <span className="bg-red-900 text-red-300 text-xs font-bold px-3 py-1 rounded-full">87% Match</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-[#0d1117] rounded-lg px-4 py-3">
              <span className="text-[#8b949e] text-sm">github.com/user/fizzbuzz-solutions</span>
              <span className="text-red-400 text-sm font-semibold">87%</span>
            </div>
            <div className="flex items-center justify-between bg-[#0d1117] rounded-lg px-4 py-3">
              <span className="text-[#8b949e] text-sm">stackoverflow.com/questions/fizzbuzz</span>
              <span className="text-yellow-400 text-sm font-semibold">62%</span>
            </div>
            <div className="flex items-center justify-between bg-[#0d1117] rounded-lg px-4 py-3">
              <span className="text-[#8b949e] text-sm">leetcode.com/discuss/fizzbuzz</span>
              <span className="text-green-400 text-sm font-semibold">31%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No surprises.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$13<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited code submissions",
              "GitHub + Stack Overflow scan",
              "LeetCode & HackerRank scan",
              "Detailed similarity reports",
              "Source links & highlights",
              "Dashboard & history",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-center">
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does CodeGuard detect plagiarism?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">We scan submitted code against public GitHub repositories, Stack Overflow answers, and popular coding challenge platforms using fingerprinting and similarity algorithms. Results include a percentage match and direct links to the original sources.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Which programming languages are supported?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">CodeGuard supports all major languages including Python, JavaScript, TypeScript, Java, C++, Go, Ruby, and more. Our engine is language-agnostic and works on any plain-text code file.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I cancel my subscription at any time?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Yes. You can cancel anytime from your billing portal with no penalties. Your access continues until the end of the current billing period.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] px-6 py-8 text-center text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} CodeGuard. All rights reserved.</p>
      </footer>
    </main>
  );
}
