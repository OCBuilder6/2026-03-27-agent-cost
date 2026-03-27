"use client";

interface HeroProps {
  onDemoClick: () => void;
}

export default function Hero({ onDemoClick }: HeroProps) {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full border border-violet-100 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>
          Now tracking $2.4M in agent spend across 180+ teams
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.05] tracking-tight mb-6 text-balance">
          Your AI agents are
          <br />
          <span className="text-violet-600">costing more than you think.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          AgentCost gives engineering and finance teams full visibility into AI agent spend — by workflow, model, team, and outcome. Stop flying blind.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onDemoClick}
            className="bg-violet-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-violet-700 transition-colors text-base"
          >
            See live dashboard →
          </button>
          <button className="border border-slate-200 text-slate-700 px-8 py-3.5 rounded-xl font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors text-base">
            Book a demo
          </button>
        </div>
        <p className="text-sm text-slate-400 mt-4">No credit card required · Works with OpenAI, Anthropic, Bedrock, Vertex AI</p>

        {/* Hero visual */}
        <div className="mt-16 bg-slate-50 rounded-2xl border border-slate-200 p-6 text-left shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">This month&apos;s AI spend</p>
              <p className="text-3xl font-bold text-slate-900 mt-0.5">$84,392 <span className="text-sm font-normal text-red-500">↑ 34%</span></p>
            </div>
            <div className="flex gap-6 text-right">
              <div>
                <p className="text-xs text-slate-400">Agents running</p>
                <p className="text-lg font-semibold text-slate-900">47</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Avg cost/task</p>
                <p className="text-lg font-semibold text-slate-900">$0.18</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">ROI positive</p>
                <p className="text-lg font-semibold text-emerald-600">62%</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: "Customer Support Bot", cost: "$21,440", trend: "+12%", status: "high-roi" },
              { name: "Code Review Agent", cost: "$18,920", trend: "+8%", status: "high-roi" },
              { name: "Data Enrichment Pipeline", cost: "$14,200", trend: "+61%", status: "alert" },
              { name: "Sales Outreach AI", cost: "$12,100", trend: "-4%", status: "normal" },
              { name: "Invoice Processing", cost: "$9,840", trend: "+22%", status: "normal" },
              { name: "Content Generator", cost: "$7,892", trend: "+95%", status: "alert" },
            ].map((agent) => (
              <div key={agent.name} className="bg-white rounded-xl p-3 border border-slate-100">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-xs font-medium text-slate-700 leading-snug">{agent.name}</p>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    agent.status === "high-roi" ? "bg-emerald-50 text-emerald-600" :
                    agent.status === "alert" ? "bg-red-50 text-red-600" :
                    "bg-slate-100 text-slate-500"
                  }`}>
                    {agent.status === "high-roi" ? "ROI ✓" : agent.status === "alert" ? "⚠ spike" : "stable"}
                  </span>
                </div>
                <p className="text-lg font-bold text-slate-900">{agent.cost}</p>
                <p className={`text-xs ${agent.trend.startsWith("+") && parseInt(agent.trend) > 20 ? "text-red-500" : "text-slate-400"}`}>
                  {agent.trend} vs last month
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
