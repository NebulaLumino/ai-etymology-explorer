'use client';

import { useState } from 'react';

export default function EtymologyExplorerPage() {
  const [word, setWord] = useState('');
  const [language, setLanguage] = useState('');
  const [depth, setDepth] = useState('standard');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!word.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word, language, depth }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to explore etymology. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-teal-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-3xl">🔤</span>
          <div>
            <h1 className="text-xl font-bold text-teal-400">Linguistic Pattern & Etymology Explorer</h1>
            <p className="text-xs text-gray-400">AI-powered linguistic roots and patterns analyzer</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-teal-500/20 rounded-2xl p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-teal-300">Word or Phrase</label>
              <input
                type="text"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                placeholder="e.g. serendipity, kindergarten, algorithm"
                className="bg-gray-800 border border-teal-500/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-teal-300">Language of Interest (optional)</label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                placeholder="e.g. Latin, Greek, Old Norse"
                className="bg-gray-800 border border-teal-500/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-teal-300">Exploration Depth</label>
            <select
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              className="bg-gray-800 border border-teal-500/30 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
            >
              <option value="brief">Brief (~200 words)</option>
              <option value="standard">Standard (~500 words)</option>
              <option value="deep">Deep Dive (~800 words)</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Tracing Linguistic Roots…' : '🔍 Explore Etymology & Patterns'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-teal-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-bold text-teal-300 mb-4 uppercase tracking-wider">Etymology Report</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </main>
    </div>
  );
}
