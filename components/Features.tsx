export default function Features() {
  const features = [
    {
      icon: "💰",
      title: "Spend by agent, model & team",
      description: "Break down every token and API call to its source. Know exactly which workflow triggered $800 in Sonnet calls at 3am on a Tuesday.",
    },
    {
      icon: "📈",
      title: "ROI scoring — not just cost",
      description: "Correlate agent spend with business outcomes: tickets resolved, revenue influenced, time saved. Cost without outcome is just noise.",
    },
    {
      icon: "🚨",
      title: "Anomaly alerts in real time",
      description: "A runaway prompt loop or recursive agent call can burn thousands in minutes. AgentCost detects spend spikes and pages your team before damage is done.",
    },
    {
      icon: "🧩",
      title: "One SDK, every provider",
      description: "OpenAI, Anthropic, Google Vertex, AWS Bedrock, Mistral, Cohere — all in one dashboard. No more tab-switching between 6 billing consoles.",
    },
    {
      icon: "🏷️",
      title: "Cost attribution & chargebacks",
      description: "Tag spend to business units, products, or customers. Run AI as a profit center. Bill internal teams or customers for what they actually use.",
    },
    {
      icon: "🔮",
      title: "Forecasting & budget guardrails",
      description: "Predict next month's spend based on growth trends. Set hard budget caps per team or workflow — auto-throttle before you blow past targets.",
    },
  ];

  return (
    <section id="features" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Everything you need to run AI economics
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Built for teams shipping AI in production — not for PoC-stage experiments.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-violet-200 hover:shadow-sm transition-all">
              <div className="text-2xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2 text-base">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
