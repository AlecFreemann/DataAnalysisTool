'use client';

import { useState } from 'react';
import CSVUploader from './CSVUploader';
import { normalizeData } from '@/lib/csvParser';
import { calculateStatistics, simpleKMeans } from '@/lib/analysis';

interface Segment {
  name: string;
  customers: number;
  avgSpend: string;
  growth: string;
  color: string;
  members: Record<string, unknown>[];
}

export default function CustomerSegmentation() {
  const [segments, setSegments] = useState<Segment[] | null>(null);
  const [rawData, setRawData] = useState<Record<string, unknown>[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [numSegments, setNumSegments] = useState(3);

  const handleDataLoaded = (data: Record<string, unknown>[]) => {
    const normalized = normalizeData(data, 'customerSegmentation');
    setRawData(normalized);
    setErrors([]);
    performSegmentation(normalized, numSegments);
  };

  const performSegmentation = (data: Record<string, unknown>[], k: number) => {
    // Perform K-means clustering on numeric features
    const clusters = simpleKMeans(
      data,
      ['total_spend', 'purchase_count'],
      k
    );

    const colors = [
      'bg-emerald-500',
      'bg-blue-500',
      'bg-orange-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-cyan-500',
    ];

    const newSegments = clusters.map((cluster, idx) => {
      const spendValues = cluster.members
        .map((m) => (typeof m.total_spend === 'number' ? m.total_spend : 0))
        .filter((v) => v > 0);
      const avgSpend = spendValues.length > 0
        ? (spendValues.reduce((a, b) => a + b, 0) / spendValues.length).toFixed(2)
        : '0';

      const purchaseValues = cluster.members
        .map((m) =>
          typeof m.purchase_count === 'number' ? m.purchase_count : 0
        )
        .filter((v) => v > 0);
      const avgPurchases = purchaseValues.length > 0
        ? (purchaseValues.reduce((a, b) => a + b, 0) / purchaseValues.length).toFixed(1)
        : '0';

      const segmentNames = [
        'Premium Tier',
        'Growth Potential',
        'Emerging',
        'Niche',
      ];

      return {
        name: segmentNames[idx] || `Segment ${idx + 1}`,
        customers: cluster.members.length,
        avgSpend: `$${Number(avgSpend).toLocaleString()}`,
        growth: `${avgPurchases} purchases/period`,
        color: colors[idx % colors.length],
        members: cluster.members,
      };
    });

    setSegments(newSegments);
  };

  const handleSegmentsChange = () => {
    if (rawData) {
      performSegmentation(rawData, numSegments);
    }
  };

  return (
    <div className="space-y-10">
      <div className="animate-fadeInUp">
        <h2 className="text-4xl font-bold text-white">Customer Segmentation</h2>
        <p className="mt-3 text-lg text-slate-300 leading-relaxed max-w-2xl">
          Upload customer data and automatically segment into groups based on behavior and spending patterns.
        </p>
      </div>

      {/* CSV Uploader */}
      <CSVUploader
        toolType="customerSegmentation"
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

      {/* Segmentation Overview */}
      {segments && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {segments.map((segment, idx) => (
              <div
                key={segment.name}
                className="group rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/40 to-slate-800/20 p-7 card-hover overflow-hidden relative animate-fadeInUp"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    segment.color === 'bg-emerald-500'
                      ? 'from-emerald-500/5 to-emerald-600/5'
                      : segment.color === 'bg-blue-500'
                        ? 'from-blue-500/5 to-blue-600/5'
                        : segment.color === 'bg-orange-500'
                          ? 'from-orange-500/5 to-orange-600/5'
                          : segment.color === 'bg-purple-500'
                            ? 'from-purple-500/5 to-purple-600/5'
                            : segment.color === 'bg-pink-500'
                              ? 'from-pink-500/5 to-pink-600/5'
                              : 'from-cyan-500/5 to-cyan-600/5'
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`h-4 w-4 rounded-full ${segment.color} shadow-lg`}
                      style={{
                        boxShadow: `0 0 12px ${
                          segment.color === 'bg-emerald-500'
                            ? 'rgba(16, 185, 129, 0.4)'
                            : segment.color === 'bg-blue-500'
                              ? 'rgba(59, 130, 246, 0.4)'
                              : segment.color === 'bg-orange-500'
                                ? 'rgba(249, 115, 22, 0.4)'
                                : segment.color === 'bg-purple-500'
                                  ? 'rgba(139, 92, 246, 0.4)'
                                  : segment.color === 'bg-pink-500'
                                    ? 'rgba(236, 72, 153, 0.4)'
                                    : 'rgba(34, 211, 238, 0.4)'
                        }`,
                      }}
                    />
                    <h3 className="font-bold text-white text-lg group-hover:text-blue-300 transition-colors">
                      {segment.name}
                    </h3>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="border-t border-slate-700/30 pt-3">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        Customers
                      </p>
                      <p className="text-3xl font-bold text-white mt-1 group-hover:text-blue-300 transition-colors">
                        {segment.customers}
                      </p>
                    </div>

                    <div className="border-t border-slate-700/30 pt-3">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        Avg Spend
                      </p>
                      <p className="text-2xl font-bold text-white mt-1">
                        {segment.avgSpend}
                      </p>
                    </div>

                    <div className="border-t border-slate-700/30 pt-3">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                        Activity
                      </p>
                      <p className="text-lg font-bold text-slate-200 mt-1">
                        {segment.growth}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Analysis Controls */}
          <div className="rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/40 to-slate-800/20 p-8 card-hover animate-fadeInUp">
            <h3 className="mb-6 text-xl font-bold text-white">Segment Configuration</h3>
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">
                  Number of Segments
                </label>
                <input
                  type="number"
                  min="2"
                  max="6"
                  value={numSegments}
                  onChange={(e) => setNumSegments(Math.max(2, parseInt(e.target.value) || 3))}
                  className="input-field w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2.5 text-white font-medium focus-ring"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleSegmentsChange}
                  className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-2.5 font-semibold text-white transition-all btn-transition hover:from-blue-500 hover:to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 focus-ring"
                >
                  Re-segment
                </button>
              </div>
            </div>
          </div>

          {/* Segment Statistics */}
          <div className="rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/40 to-slate-800/20 p-8 animate-fadeInUp">
            <h3 className="mb-8 text-xl font-bold text-white">Segment Statistics</h3>
            <div className="space-y-4">
              {segments.map((segment) => {
                const spendValues = segment.members
                  .map((m) =>
                    typeof m.total_spend === 'number' ? m.total_spend : 0
                  )
                  .filter((v) => v > 0);
                const spendStats =
                  spendValues.length > 0
                    ? calculateStatistics(spendValues)
                    : null;

                return (
                  <div
                    key={segment.name}
                    className="p-4 rounded-lg border border-slate-700/30 bg-slate-800/50"
                  >
                    <h4 className="font-semibold text-white mb-3">
                      {segment.name} ({segment.customers} customers)
                    </h4>
                    {spendStats && (
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400">Avg Spend</p>
                          <p className="text-slate-100 font-semibold">
                            ${spendStats.mean.toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400">Min-Max</p>
                          <p className="text-slate-100 font-semibold">
                            ${spendStats.min.toFixed(0)} - $
                            {spendStats.max.toFixed(0)}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400">Std Dev</p>
                          <p className="text-slate-100 font-semibold">
                            ${spendStats.stdDev.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {!segments && !errors.length && (
        <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-8 text-center">
          <p className="text-slate-400">
            Upload a CSV file to analyze and segment your customer data.
          </p>
        </div>
      )}
    </div>
  );
}
