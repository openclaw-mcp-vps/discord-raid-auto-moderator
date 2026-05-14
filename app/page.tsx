export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          AI-Powered Discord Moderation
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Raids Before They<br />Destroy Your Community
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Automatically detect coordinated spam attacks, mass joins, and raid patterns.
          Apply timeouts, kicks, and channel lockdowns in real-time — no manual intervention needed.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Protect My Server — $12/mo
        </a>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            ["< 500ms", "Detection latency"],
            ["99.9%", "Uptime SLA"],
            ["10k+", "Raids blocked"],
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">PRO PLAN</div>
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Per Discord server. Cancel anytime.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Real-time raid detection",
              "Auto timeout, kick & ban",
              "Channel lockdown triggers",
              "Behavioral pattern analysis",
              "Join surge detection",
              "Spam content fingerprinting",
              "Moderation action logs",
              "Priority support",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does raid detection work?",
              a: "Our bot monitors message velocity, join rates, and content similarity in real-time. When coordinated patterns exceed configurable thresholds, it automatically triggers moderation actions within milliseconds.",
            },
            {
              q: "Will it ban legitimate users?",
              a: "The behavioral analysis uses multi-signal scoring to minimize false positives. Accounts with established history and normal behavior patterns are weighted differently from new or suspicious accounts.",
            },
            {
              q: "What permissions does the bot need?",
              a: "The bot requires Manage Messages, Timeout Members, Kick Members, and Manage Channels permissions to apply moderation actions. You control which actions are enabled per server.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Discord Raid Auto-Moderator. Not affiliated with Discord Inc.
      </footer>
    </main>
  )
}
