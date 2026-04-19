"use client";

import { useState } from "react";

export default function InsuranceGapPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");

    const formData = new FormData(e.currentTarget);
    const fields: Record<string, string> = {};
        fields["age"] = "";
    fields["marital_status"] = "";
    fields["annual_income"] = "";
    fields["dependents"] = "";
    fields["homeowner"] = "";
    fields["current_life_insurance"] = "";
    fields["current_disability"] = "";
    fields["current_umbrella"] = "";
    formData.forEach((value, key) => {
      fields[key] = value as string;
    });

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          prompt: "Generate a comprehensive financial report for this scenario. Respond in well-structured markdown.",
        }),
      });

      const data = await res.json();
      if (data.result) {
        setResult(data.result);
      } else {
        setError(data.error || "Generation failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
            AI Insurance Coverage Gap & Recommendation Analyzer
          </h1>
          <p className="text-gray-400 text-lg">Analyze insurance coverage gaps across life, disability, liability, and property insurance with specific recommendations.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Age</label>
        <input
          type="text"
          name="age"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Marital Status</label>
        <input
          type="text"
          name="marital_status"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Annual Income</label>
        <input
          type="text"
          name="annual_income"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Dependents</label>
        <input
          type="text"
          name="dependents"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Homeowner</label>
        <input
          type="text"
          name="homeowner"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Current Life Insurance</label>
        <input
          type="text"
          name="current_life_insurance"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Current Disability</label>
        <input
          type="text"
          name="current_disability"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Current Umbrella</label>
        <input
          type="text"
          name="current_umbrella"
          placeholder="Enter value..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all
              bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600
              disabled:opacity-50 disabled:cursor-not-allowed
              shadow-lg shadow-amber-900/30`}
          >
            {loading ? "Generating Report..." : "Generate Report"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 mb-8 text-red-300 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-amber-400">Generated Report</h2>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-sm text-gray-400 hover:text-white px-3 py-1 rounded border border-gray-700 transition-colors"
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed bg-gray-800/50 p-4 rounded-xl overflow-x-auto">
              {result}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
