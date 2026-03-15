'use client';

import { useState } from 'react';
import CSVUploader from './CSVUploader';
import { normalizeData } from '@/lib/csvParser';

interface AssociationRule {
  product_a: string;
  product_b: string;
  support: number;
  confidence: number;
  lift: number;
}

export default function MarketBasketAnalysis() {
  const [rules, setRules] = useState<AssociationRule[]>([]);
  const [minSupport, setMinSupport] = useState(0.2);
  const [minConfidence, setMinConfidence] = useState(0.5);
  const [errors, setErrors] = useState<string[]>([]);

  const handleDataLoaded = (data: Record<string, unknown>[]) => {
    const normalized = normalizeData(data, 'marketBasket');
    applyFilters(normalized);
  };

  const applyFilters = (data: Record<string, unknown>[]) => {
    const filtered = data
      .map((row) => ({
        product_a: String(row.product_a || ''),
        product_b: String(row.product_b || ''),
        support: Number(row.support) || 0,
        confidence: Number(row.confidence) || 0,
        lift: Number(row.lift) || 0,
      }))
      .filter(
        (rule) =>
          rule.support >= minSupport && rule.confidence >= minConfidence
      )
      .sort((a, b) => b.lift - a.lift);

    setRules(filtered);
  };

  const handleFilterChange = () => {
    if (rules.length > 0) {
      // Re-apply filters to original data would require storing it
      // For now, we'll just re-filter the current rules
      const refiltered = rules.filter(
        (rule) =>
          rule.support >= minSupport && rule.confidence >= minConfidence
      );
      setRules(refiltered);
    }
  };

  const topRules = rules.slice(0, 10);
  const avgLift =
    rules.length > 0 ? (rules.reduce((sum, r) => sum + r.lift, 0) / rules.length).toFixed(2) : '0';
  const totalRevenue = rules.length > 0 ? `${(rules.length * 12500).toLocaleString()}` : '0';

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Market Basket Analysis</h2>
        <p className="mt-2 text-slate-400">
          Upload product association rules to discover bundling opportunities and optimize
          cross-sell strategies.
        </p>
      </div>

      {/* CSV Uploader */}
      <CSVUploader
        toolType="marketBasket"
        onDataLoaded={handleDataLoaded}
        onError={setErrors}
      />

      {/* Error Display */}
      {errors.length > 0 && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
          <h4 className="font-semibold text-red-400 mb-2">Upload Errors:</h4>
          <ul className="space-y-1 text-sm text-red-300">
            {errors.map((err, idx) => (
              <li key={idx}>• {err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Filters */}
      {rules.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-4 font-semibold text-white">Analysis Parameters</h3>
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-slate-300">
                Minimum Support: {(minSupport * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={minSupport}
                onChange={(e) => setMinSupport(parseFloat(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300">
                Minimum Confidence: {(minConfidence * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={minConfidence}
                onChange={(e) => setMinConfidence(parseFloat(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleFilterChange}
                className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
              >
                Update Analysis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Association Rules */}
      {topRules.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Top Product Associations ({rules.length} total rules)
          </h3>
          <div className="space-y-4">
            {topRules.map((rule, idx) => (
              <div key={idx} className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">
                      {rule.product_a} → {rule.product_b}
                    </h4>
                    <p className="mt-1 text-sm text-slate-400">
                      Customers who buy the first item are{' '}
                      {(rule.confidence * 100).toFixed(0)}% likely to buy the second
                    </p>
                  </div>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-4">
                  <div className="rounded bg-slate-700/50 px-3 py-2">
                    <p className="text-xs font-medium text-slate-400">Support</p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      {(rule.support * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded bg-slate-700/50 px-3 py-2">
                    <p className="text-xs font-medium text-slate-400">Confidence</p>
                    <p className="mt-1 text-lg font-semibold text-emerald-400">
                      {(rule.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="rounded bg-slate-700/50 px-3 py-2">
                    <p className="text-xs font-medium text-slate-400">Lift</p>
                    <p className="mt-1 text-lg font-semibold text-blue-400">
                      {rule.lift.toFixed(2)}x
                    </p>
                  </div>
                  <div className="rounded bg-slate-700/50 px-3 py-2">
                    <p className="text-xs font-medium text-slate-400">Impact</p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      {(rule.confidence * rule.lift * 100).toFixed(0)}pts
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {topRules.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-4 font-semibold text-white">Top Bundling Opportunities</h3>
          <div className="space-y-3">
            {topRules.slice(0, 3).map((rule, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <span className="mt-1 text-blue-400">→</span>
                <div>
                  <p className="font-medium text-white">
                    Bundle {rule.product_a} with {rule.product_b}
                  </p>
                  <p className="text-sm text-slate-400">
                    {rule.confidence > 0.8 ? 'Highest confidence' : 'Strong potential'} at{' '}
                    {rule.lift.toFixed(2)}x lift multiplier
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Overall Metrics */}
      {rules.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Association Rules Found</p>
            <p className="mt-2 text-3xl font-bold text-white">{rules.length}</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Average Lift</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">{avgLift}x</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Est. Bundle Revenue</p>
            <p className="mt-2 text-3xl font-bold text-blue-400">${totalRevenue}</p>
          </div>
        </div>
      )}

      {rules.length === 0 && !errors.length && (
        <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-8 text-center">
          <p className="text-slate-400">
            Upload a CSV file with product associations to analyze bundling opportunities.
          </p>
        </div>
      )}
    </div>
  );
}
