'use client';

import { useState } from 'react';
import CSVUploader from './CSVUploader';
import { normalizeData } from '@/lib/csvParser';

interface Competitor {
  competitor_name: string;
  market_share: number;
  revenue: number;
  customer_count: number;
  avg_price: number;
  satisfaction_score: number;
}

export default function CompetitiveAnalysis() {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const handleDataLoaded = (data: Record<string, unknown>[]) => {
    const normalized = normalizeData(data, 'competitiveAnalysis')
      .map((row): Competitor => ({
        competitor_name: String(row.competitor_name || ''),
        market_share: Number(row.market_share) || 0,
        revenue: Number(row.revenue) || 0,
        customer_count: Number(row.customer_count) || 0,
        avg_price: Number(row.avg_price) || 0,
        satisfaction_score: Number(row.satisfaction_score) || 0,
      }))
      .sort((a, b) => b.market_share - a.market_share);

    setCompetitors(normalized);
    setErrors([]);
  };

  const totalMarketShare = competitors.reduce((sum, c) => sum + c.market_share, 0);
  const ourPosition = competitors.length > 0 ? competitors[0] : null;
  const avgSatisfaction =
    competitors.length > 0
      ? (competitors.reduce((sum, c) => sum + c.satisfaction_score, 0) /
          competitors.length).toFixed(1)
      : '0';
  const avgPrice =
    competitors.length > 0
      ? (competitors.reduce((sum, c) => sum + c.avg_price, 0) /
          competitors.length).toFixed(0)
      : '0';

  const opportunities = [
    {
      title: 'Price Positioning',
      description: 'Analyze competitive pricing and implement value-based strategy',
      impact: 'High',
    },
    {
      title: 'Market Share Growth',
      description: 'Identify underserved segments and capture market opportunities',
      impact: 'Critical',
    },
    {
      title: 'Customer Satisfaction',
      description: 'Benchmark against competitors and improve satisfaction scores',
      impact: 'High',
    },
    {
      title: 'Market Expansion',
      description: 'Target segments where competitors have lower presence',
      impact: 'Medium',
    },
  ];

  const threats = [
    {
      threat: 'Competitor market expansion',
      mitigation:
        'Accelerate product features and increase market presence in key segments',
      priority: 'Critical',
    },
    {
      threat: 'Price-based competition',
      mitigation:
        'Emphasize value-add services and build brand loyalty programs',
      priority: 'High',
    },
    {
      threat: 'Customer satisfaction gaps',
      mitigation:
        'Invest in customer experience and support quality improvements',
      priority: 'High',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Competitive Analysis</h2>
        <p className="mt-2 text-slate-400">
          Upload competitor data to benchmark market position and identify strategic
          opportunities.
        </p>
      </div>

      {/* CSV Uploader */}
      <CSVUploader
        toolType="competitiveAnalysis"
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

      {/* Market Overview */}
      {competitors.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Competitors Analyzed</p>
            <p className="mt-2 text-3xl font-bold text-white">
              {competitors.length}
            </p>
            <p className="mt-2 text-xs text-slate-400">in dataset</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Avg Market Share</p>
            <p className="mt-2 text-3xl font-bold text-blue-400">
              {(totalMarketShare / competitors.length).toFixed(1)}%
            </p>
            <p className="mt-2 text-xs text-slate-400">across competitors</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <p className="text-sm font-medium text-slate-400">Avg Satisfaction</p>
            <p className="mt-2 text-3xl font-bold text-emerald-400">
              {avgSatisfaction}⭐
            </p>
            <p className="mt-2 text-xs text-slate-400">
              avg customer score
            </p>
          </div>
        </div>
      )}

      {/* Competitive Landscape */}
      {competitors.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-white">Competitive Landscape</h3>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
            <div className="space-y-6">
              {/* Market Share */}
              <div>
                <h4 className="mb-4 font-semibold text-white">
                  Market Share Distribution
                </h4>
                <div className="space-y-3">
                  {competitors.map((comp, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-300">
                          {comp.competitor_name}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {comp.market_share.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-700">
                        <div
                          className={`h-full rounded-full ${
                            idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-orange-500' : idx === 2 ? 'bg-purple-500' : idx === 3 ? 'bg-emerald-500' : 'bg-pink-500'
                          }`}
                          style={{ width: `${comp.market_share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Metrics */}
              <div className="border-t border-slate-700 pt-6">
                <h4 className="mb-4 font-semibold text-white">
                  Performance Metrics Comparison
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="pb-3 text-left text-slate-400">
                          Competitor
                        </th>
                        <th className="pb-3 text-right text-slate-400">
                          Market Share
                        </th>
                        <th className="pb-3 text-right text-slate-400">
                          Avg Price
                        </th>
                        <th className="pb-3 text-right text-slate-400">
                          Satisfaction
                        </th>
                        <th className="pb-3 text-right text-slate-400">
                          Customers
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {competitors.map((comp, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-slate-700 hover:bg-slate-700/30"
                        >
                          <td className="py-3 text-slate-300">
                            {comp.competitor_name}
                          </td>
                          <td className="py-3 text-right font-semibold text-white">
                            {comp.market_share.toFixed(1)}%
                          </td>
                          <td className="py-3 text-right font-semibold text-white">
                            ${comp.avg_price.toLocaleString()}
                          </td>
                          <td className="py-3 text-right">
                            <span
                              className={`font-semibold ${
                                comp.satisfaction_score >=
                                parseFloat(avgSatisfaction)
                                  ? 'text-emerald-400'
                                  : 'text-slate-300'
                              }`}
                            >
                              {comp.satisfaction_score}⭐
                            </span>
                          </td>
                          <td className="py-3 text-right font-semibold text-white">
                            {(comp.customer_count / 1000).toFixed(1)}K
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Strategic Opportunities */}
      {competitors.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-white">Strategic Opportunities</h3>
          <div className="space-y-4">
            {opportunities.map((opp, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-white">{opp.title}</h4>
                    <p className="mt-2 text-sm text-slate-400">
                      {opp.description}
                    </p>
                  </div>
                  <div className="ml-4">
                    <span
                      className={`inline-block rounded px-3 py-1 text-xs font-semibold ${
                        opp.impact === 'Critical'
                          ? 'bg-red-500/20 text-red-400'
                          : opp.impact === 'High'
                            ? 'bg-orange-500/20 text-orange-400'
                            : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {opp.impact} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Threat Assessment */}
      {competitors.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-white">Threat Assessment</h3>
          <div className="space-y-4">
            {threats.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      item.priority === 'Critical'
                        ? 'bg-red-500/20'
                        : 'bg-orange-500/20'
                    }`}
                  >
                    <span
                      className={
                        item.priority === 'Critical'
                          ? 'text-red-400'
                          : 'text-orange-400'
                      }
                    >
                      !
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{item.threat}</h4>
                    <p className="mt-2 text-sm text-slate-400">
                      <strong>Mitigation:</strong> {item.mitigation}
                    </p>
                    <p className="mt-2">
                      <span
                        className={`inline-block rounded px-2 py-1 text-xs font-semibold ${
                          item.priority === 'Critical'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-orange-500/20 text-orange-400'
                        }`}
                      >
                        {item.priority} Priority
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strategic Recommendations */}
      {competitors.length > 0 && (
        <div className="rounded-lg border border-purple-500/30 bg-gradient-to-r from-purple-500/10 to-purple-600/10 p-6">
          <h3 className="mb-4 font-semibold text-purple-400">
            Strategic Recommendations
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-start space-x-2">
              <span className="mt-1 text-purple-400">→</span>
              <span>
                Focus on segments where competitors have lower market presence
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="mt-1 text-purple-400">→</span>
              <span>
                Develop pricing strategy relative to market average (${avgPrice})
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="mt-1 text-purple-400">→</span>
              <span>
                Improve customer satisfaction above market average ({avgSatisfaction}⭐)
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="mt-1 text-purple-400">→</span>
              <span>Monitor competitive moves and adjust strategy accordingly</span>
            </li>
          </ul>
        </div>
      )}

      {competitors.length === 0 && !errors.length && (
        <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-8 text-center">
          <p className="text-slate-400">
            Upload a CSV file with competitor data to analyze market positioning.
          </p>
        </div>
      )}
    </div>
  );
}
