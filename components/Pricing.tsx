export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "forever",
      description: "For small teams exploring AI costs.",
      features: [
        "Up to 3 providers connected",
        "30-day spend history",
        "Basic cost breakdown",
        "Email alerts",
        "2 seats",
      ],
      cta: "Get started free",
      highlight: false,
    },
    {
      name: "Growth",
      price: "$149",
      period: "per month",
      description: "For teams running AI in production.",
      features: [
        "Unlimited providers",
        "12-month history + forecasting",
        "Workflow-level attribution",
        "Anomaly detection & Slack alerts",
        "Budget guardrails",
        "10 seats",
        "CSV & Datadog export",
      ],
      cta: "Start 14-day trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For orgs with complex AI operations.",
      features: [
        "Everything in Growth",
        "Internal chargeback reports",
        "SSO & SCIM",
        "Audit logs",
        "Dedicated Slack channel",
        "SLA & security review",
        "Unlimited seats",
      ],
      cta: "Talk to sales",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Simple pricing, serious ROI
          </h2>
          <p className="text-lg text-slate-500">
            Teams on Growth typically cut AI spend by 20–40% in the first 60 days.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 flex flex-col ${
                plan.highlight
                  ? "bg-violet-600 text-white shadow-xl shadow-violet-200 ring-1 ring-violet-500"
                  : "bg-white border border-slate-200"
              }`}
            >
              <div className="mb-6">
                <p className={`text-sm font-semibold mb-2 ${plan.highlight ? "text-violet-200" : "text-slate-500"}`}>
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-violet-200" : "text-slate-400"}`}>
                    /{plan.period}
                  </span>
                </div>
                <p className={`text-sm ${plan.highlight ? "text-violet-200" : "text-slate-500"}`}>
                  {plan.description}
                </p>
              </div>
              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-violet-200" : "text-violet-500"}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlight ? "text-violet-100" : "text-slate-600"}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlight
                    ? "bg-white text-violet-700 hover:bg-violet-50"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
