export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Connect your providers",
      description: "Paste your API keys or install our lightweight SDK. We pull billing data and token logs directly — no agent re-architecting required.",
    },
    {
      step: "02",
      title: "Tag your workflows",
      description: "Add a single metadata header to your agent calls to attribute spend. Our auto-tagger detects common frameworks (LangChain, AutoGen, CrewAI) without code changes.",
    },
    {
      step: "03",
      title: "Set budgets & alerts",
      description: "Define spend limits per team, workflow, or model. Get Slack or PagerDuty alerts before runaway agents drain your budget.",
    },
    {
      step: "04",
      title: "Optimize with confidence",
      description: "Use our model recommendation engine to swap expensive calls for cheaper alternatives — with projected savings calculated before you make the change.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Set up in 15 minutes
          </h2>
          <p className="text-lg text-slate-500">
            Most teams get full visibility on day one.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="flex gap-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold text-sm">
                {s.step}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1.5">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Integrations strip */}
        <div className="mt-16 text-center">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-6">Works with every major provider</p>
          <div className="flex flex-wrap justify-center gap-4">
            {["OpenAI", "Anthropic", "Google Vertex", "AWS Bedrock", "Mistral", "Cohere", "Azure OpenAI", "Together AI"].map((p) => (
              <span key={p} className="bg-slate-50 border border-slate-200 text-slate-600 text-sm px-4 py-2 rounded-lg font-medium">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
