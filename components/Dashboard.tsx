"use client";

import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from "recharts";

interface AgentRecord {
  id: string;
  name: string;
  model: string;
  team: string;
  calls: number;
  tokens: number;
  costUsd: number;
  trend: number; // % change vs last month
  roi: "high" | "medium" | "low" | "unknown";
  category: string;
}

interface ModelPrice {
  id: string;
  name: string;
  inputPerM: number;
  outputPerM: number;
  vendor: string;
}

const DEMO_AGENTS: AgentRecord[] = [
  { id: "a1", name: "Customer Support Bot", model: "claude-sonnet-4-5", team: "CX", calls: 48200, tokens: 9200000, costUsd: 21440, trend: 12, roi: "high", category: "Support" },
  { id: "a2", name: "Code Review Agent", model: "gpt-4o", team: "Engineering", calls: 12800, tokens: 7800000, costUsd: 18920, trend: 8, roi: "high", category: "Dev Tools" },
  { id: "a3", name: "Data Enrichment Pipeline", model: "gpt-4-turbo", team: "Revenue Ops", calls: 32000, tokens: 6400000, costUsd: 14200, trend: 61, roi: "low", category: "Data" },
  { id: "a4", name: "Sales Outreach AI", model: "claude-haiku-3-5", team: "Sales", calls: 89000, tokens: 11200000, costUsd: 12100, trend: -4, roi: "medium", category: "Sales" },
  { id: "a5", name: "Invoice Processing", model: "gpt-4o-mini", team: "Finance", calls: 22000, tokens: 4900000, costUsd: 9840, trend: 22, roi: "high", category: "Ops" },
  { id: "a6", name: "Content Generator", model: "claude-sonnet-4-5", team: "Marketing", calls: 7200, tokens: 3100000, costUsd: 7892, trend: 95, roi: "low", category: "Marketing" },
  { id: "a7", name: "Meeting Summarizer", model: "gpt-4o-mini", team: "Product", calls: 14000, tokens: 2800000, costUsd: 3200, trend: 5, roi: "high", category: "Productivity" },
  { id: "a8", name: "Legal Doc Reviewer", model: "claude-opus-4", team: "Legal", calls: 800, tokens: 1600000, costUsd: 6800, trend: 18, roi: "medium", category: "Legal" },
];

const SPEND_TREND = [
  { month: "Oct", spend: 38400, budget: 60000 },
  { month: "Nov", spend: 45200, budget: 60000 },
  { month: "Dec", spend: 52100, budget: 70000 },
  { month: "Jan", spend: 58900, budget: 70000 },
  { month: "Feb", spend: 62800, budget: 80000 },
  { month: "Mar", spend: 84392, budget: 80000 },
];

const BY_TEAM = [
  { team: "Engineering", spend: 18920 },
  { team: "CX", spend: 21440 },
  { team: "Revenue Ops", spend: 14200 },
  { team: "Sales", spend: 12100 },
  { team: "Finance", spend: 9840 },
  { team: "Marketing", spend: 7892 },
  { team: "Legal", spend: 6800 },
  { team: "Product", spend: 3200 },
];

const ROI_COLOR: Record<string, string> = {
  high: "text-emerald-600 bg-emerald-50",
  medium: "text-amber-600 bg-amber-50",
  low: "text-red-600 bg-red-50",
  unknown: "text-slate-500 bg-slate-100",
};

const ROI_LABEL: Record<string, string> = {
  high: "High ROI",
  medium: "Medium ROI",
  low: "⚠ Low ROI",
  unknown: "Unscored",
};

interface DashboardProps {
  onBack: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  const [models, setModels] = useState<ModelPrice[]>([]);
  const [loadingModels, setLoadingModels] = useState(true);
  const [activeTab, setActiveTab] = useState<"agents" | "spend" | "models">("agents");
  const [filterTeam, setFilterTeam] = useState("All");
  const [sortBy, setSortBy] = useState<"cost" | "trend" | "calls">("cost");

  const totalSpend = DEMO_AGENTS.reduce((s, a) => s + a.costUsd, 0);
  const totalCalls = DEMO_AGENTS.reduce((s, a) => s + a.calls, 0);
  const highRoiCount = DEMO_AGENTS.filter((a) => a.roi === "high").length;
  const alertCount = DEMO_AGENTS.filter((a) => a.trend > 50).length;

  // Fetch live model pricing from OpenRouter
  useEffect(() => {
    async function fetchModels() {
      try {
        const res = await fetch("https://openrouter.ai/api/v1/models");
        const data = await res.json();
        const parsed: ModelPrice[] = (data.data || [])
          .filter((m: { pricing?: { prompt?: string; completion?: string }; id?: string; name?: string }) =>
            m.pricing?.prompt && parseFloat(m.pricing.prompt) > 0
          )
          .slice(0, 20)
          .map((m: { id: string; name: string; pricing: { prompt: string; completion: string } }) => ({
            id: m.id,
            name: m.name || m.id,
            inputPerM: parseFloat(m.pricing.prompt) * 1_000_000,
            outputPerM: parseFloat(m.pricing.completion) * 1_000_000,
            vendor: m.id.split("/")[0],
          }));
        setModels(parsed);
      } catch {
        // fallback static data
        setModels([
          { id: "openai/gpt-4o", name: "GPT-4o", inputPerM: 2.5, outputPerM: 10, vendor: "openai" },
          { id: "openai/gpt-4o-mini", name: "GPT-4o Mini", inputPerM: 0.15, outputPerM: 0.6, vendor: "openai" },
          { id: "anthropic/claude-3-5-sonnet", name: "Claude 3.5 Sonnet", inputPerM: 3, outputPerM: 15, vendor: "anthropic" },
          { id: "anthropic/claude-3-haiku", name: "Claude 3 Haiku", inputPerM: 0.25, outputPerM: 1.25, vendor: "anthropic" },
          { id: "google/gemini-2.0-flash-001", name: "Gemini 2.0 Flash", inputPerM: 0.1, outputPerM: 0.4, vendor: "google" },
        ]);
      } finally {
        setLoadingModels(false);
      }
    }
    fetchModels();
  }, []);

  const teams = ["All", ...Array.from(new Set(DEMO_AGENTS.map((a) => a.team)))];

  const filtered = DEMO_AGENTS
    .filter((a) => filterTeam === "All" || a.team === filterTeam)
    .sort((a, b) => {
      if (sortBy === "cost") return b.costUsd - a.costUsd;
      if (sortBy === "trend") return b.trend - a.trend;
      return b.calls - a.calls;
    });

  return (
    <div className="pt-24 pb-16 px-4 md:px-6 min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <button
              onClick={onBack}
              className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-2"
            >
              ← Back to overview
            </button>
            <h1 className="text-2xl font-bold text-slate-900">AgentCost Dashboard</h1>
            <p className="text-sm text-slate-500 mt-0.5">March 2026 · Acme Corp workspace · Live demo data</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium">
              ⚠ Budget exceeded by $4,392
            </span>
            <button className="text-sm bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 font-medium">
              Set alert
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total spend (Mar)", value: `$${totalSpend.toLocaleString()}`, sub: "↑ 34% vs Feb", color: "text-red-500" },
            { label: "Active agents", value: DEMO_AGENTS.length.toString(), sub: "2 need review", color: "text-amber-500" },
            { label: "Total API calls", value: `${(totalCalls / 1000).toFixed(0)}K`, sub: "this month", color: "text-slate-400" },
            { label: "High-ROI agents", value: `${highRoiCount}/${DEMO_AGENTS.length}`, sub: `${alertCount} spend spikes`, color: "text-emerald-500" },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white rounded-xl p-4 border border-slate-100">
              <p className="text-xs text-slate-400 mb-1">{kpi.label}</p>
              <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
              <p className={`text-xs mt-0.5 ${kpi.color}`}>{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-slate-200 rounded-xl p-1 mb-6 w-fit">
          {(["agents", "spend", "models"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab === "models" ? "Model Pricing" : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Agents tab */}
        {activeTab === "agents" && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Agent spend breakdown</h2>
              <div className="flex gap-3">
                <select
                  value={filterTeam}
                  onChange={(e) => setFilterTeam(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600 bg-white"
                >
                  {teams.map((t) => <option key={t}>{t}</option>)}
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "cost" | "trend" | "calls")}
                  className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600 bg-white"
                >
                  <option value="cost">Sort: Cost</option>
                  <option value="trend">Sort: Trend</option>
                  <option value="calls">Sort: Calls</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-400 border-b border-slate-100">
                    <th className="text-left px-5 py-3 font-medium">Agent</th>
                    <th className="text-left px-5 py-3 font-medium hidden md:table-cell">Team</th>
                    <th className="text-left px-5 py-3 font-medium hidden md:table-cell">Model</th>
                    <th className="text-right px-5 py-3 font-medium">Calls</th>
                    <th className="text-right px-5 py-3 font-medium">Cost (Mar)</th>
                    <th className="text-right px-5 py-3 font-medium hidden md:table-cell">MoM</th>
                    <th className="text-right px-5 py-3 font-medium">ROI</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((agent, i) => (
                    <tr key={agent.id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i === filtered.length - 1 ? "border-b-0" : ""}`}>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium text-slate-900">{agent.name}</p>
                        <p className="text-xs text-slate-400">{agent.category}</p>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell">
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{agent.team}</span>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell">
                        <span className="text-xs text-slate-500 font-mono">{agent.model}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-sm text-slate-600">{agent.calls.toLocaleString()}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="text-sm font-semibold text-slate-900">${agent.costUsd.toLocaleString()}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right hidden md:table-cell">
                        <span className={`text-xs font-medium ${agent.trend > 50 ? "text-red-600" : agent.trend > 0 ? "text-slate-500" : "text-emerald-600"}`}>
                          {agent.trend > 0 ? "+" : ""}{agent.trend}%
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ROI_COLOR[agent.roi]}`}>
                          {ROI_LABEL[agent.roi]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Spend trend tab */}
        {activeTab === "spend" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900 mb-1">Monthly spend vs budget</h2>
              <p className="text-xs text-slate-400 mb-5">6-month view</p>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={SPEND_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="spend" stroke="#7c3aed" strokeWidth={2} dot={{ fill: "#7c3aed" }} name="Actual spend" />
                  <Line type="monotone" dataKey="budget" stroke="#e2e8f0" strokeWidth={2} strokeDasharray="4 4" dot={false} name="Budget" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900 mb-1">Spend by team</h2>
              <p className="text-xs text-slate-400 mb-5">March 2026</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={BY_TEAM} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="team" tick={{ fontSize: 11, fill: "#94a3b8" }} width={90} />
                  <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
                  <Bar dataKey="spend" fill="#7c3aed" radius={[0, 4, 4, 0]} name="Spend" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Model pricing tab — live data */}
        {activeTab === "models" && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-semibold text-slate-900">Live model pricing</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {loadingModels ? "Loading from OpenRouter..." : `Live data from OpenRouter API · ${models.length} models`}
                </p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${loadingModels ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"}`}>
                {loadingModels ? "⟳ Loading" : "● Live"}
              </span>
            </div>
            {loadingModels ? (
              <div className="p-12 text-center text-slate-400 text-sm">Fetching live pricing data…</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-slate-400 border-b border-slate-100">
                      <th className="text-left px-5 py-3 font-medium">Model</th>
                      <th className="text-left px-5 py-3 font-medium">Vendor</th>
                      <th className="text-right px-5 py-3 font-medium">Input / 1M tokens</th>
                      <th className="text-right px-5 py-3 font-medium">Output / 1M tokens</th>
                      <th className="text-right px-5 py-3 font-medium">Cost tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((m, i) => {
                      const total = m.inputPerM * 0.4 + m.outputPerM * 0.6;
                      const tier = total < 1 ? "Budget" : total < 5 ? "Standard" : total < 20 ? "Premium" : "Ultra";
                      const tierColor = total < 1 ? "bg-emerald-50 text-emerald-600" : total < 5 ? "bg-blue-50 text-blue-600" : total < 20 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600";
                      return (
                        <tr key={m.id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i === models.length - 1 ? "border-b-0" : ""}`}>
                          <td className="px-5 py-3.5">
                            <p className="text-sm font-medium text-slate-900 truncate max-w-[240px]">{m.name}</p>
                            <p className="text-xs text-slate-400 font-mono truncate max-w-[240px]">{m.id}</p>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full capitalize">{m.vendor}</span>
                          </td>
                          <td className="px-5 py-3.5 text-right text-sm text-slate-700 font-mono">${m.inputPerM.toFixed(2)}</td>
                          <td className="px-5 py-3.5 text-right text-sm text-slate-700 font-mono">${m.outputPerM.toFixed(2)}</td>
                          <td className="px-5 py-3.5 text-right">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${tierColor}`}>{tier}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
