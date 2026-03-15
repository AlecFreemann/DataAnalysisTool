'use client';

import { useState } from 'react';
import CSVUploader from './CSVUploader';
import { normalizeData } from '@/lib/csvParser';
import { segmentByRisk } from '@/lib/analysis';

interface RiskSegment {
  name: string;
  count: number;
  percentage: number;
  members: Record<string, unknown>[];
}

export default function ChurnPrediction() {
  const [riskThreshold, setRiskThreshold] = useState(0.5);
  const [segments, setSegments] = useState<RiskSegment[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const handleDataLoaded = (data: Record<string, unknown>[]) => {
    const normalized = normalizeData(data, 'churnPrediction');
    setTotalRecords(normalized.length);

    // Calculate churn risk score for each customer
    const scoringFunction = (row: Record<string, unknown>): number => {
      const daysSincePurchase = Number(row.days_since_purchase) || 0;
      const accountAge = Number(row.account_age_months) || 1;
      const monthlySpend = Number(row.monthly_spend) || 0;
      const supportTickets = Number(row.support_tickets) || 0;

      // Risk formula: high inactivity + low spend + many support tickets = high risk
      const inactivityRisk = Math.min(daysSincePurchase / 180, 1); // 180+ days = max risk
      const spendRisk = monthlySpend > 0 ? Math.max(0, 1 - monthlySpend / 1000) : 0.8; // Low spend = risk
      const supportRisk = Math.min(supportTickets / 10, 1); // Many tickets = risk
      const accountAgeRisk = accountAge < 3 ? 0.5 : 0; // New accounts = some risk

      return (
        inactivityRisk * 0.4 +
        spendRisk * 0.3 +
        supportRisk * 0.2 +
        accountAgeRisk * 0.1
      );
    };

    const riskSegments = segmentByRisk(normalized, scoringFunction, {
      low: 0.33,
      medium: 0.67,
      high: 1.0,
    });

    setSegments(riskSegments);
    setErrors([]);
  };

  const atRiskCount = segments
    .filter((s) => s.name !== 'Low Risk')
    .reduce((sum, s) => sum + s.count, 0);
  const highRiskCount = segments.find((s) => s.name === 'High Risk')?.count || 0;

  const retentionStrategies = [
    {
      name: 'Personalized Outreach',
      targetAudience: 'High-risk customers',
      expectedImpact: '35% reduction in churn',
      cost: '$45,000',
      timeline: '3 months',
    },
    {
      name: 'Win-Back Campaign',
      targetAudience: 'Inactive users (90+ days)',
      expectedImpact: '28% reduction in churn',
      cost: '$60,000',
      timeline: '2 months',
    },
    {
      name: 'Support Escalation',
      targetAudience: 'High support ticket volume',
      expectedImpact: '22% reduction in churn',
      cost: '$25,000',
      timeline: '1 month',
    },
    {
      name: 'Loyalty Incentives',
      targetAudience: 'Medium-risk long-term customers',
      expectedImpact: '18% reduction in churn',
      cost: '$80,000',
      timeline: '4 months',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Churn Prediction</h2>
        <p className="mt-2 text-slate-400">
          Upload customer data to identify at-risk segments and implement targeted
          retention strategies.
        </p>
      </div>

      {/* CSV Uploader */}
      <CSVUploader
        toolType="churnPrediction"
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

      {/* Risk Threshold Control */}
      {segments.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-4 font-semibold text-white">Risk Analysis Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">
                Threshold for displaying at-risk segments: {(riskThreshold * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={riskThreshold}
                onChange={(e) => setRiskThreshold(parseFloat(e.target.value))}
                className="mt-3 w-full"
              />
            </div>
            <p className="text-sm text-slate-400">
              Based on inactivity, spend patterns, and support interactions
            </p>
          </div>
        </div>
      )}

      {/* At-Risk Segments */}
      {segments.length > 0 && (
        <>
          <div>
            <h3 className="mb-4 font-semibold text-white">Customer Risk Segments</h3>
            <div className="space-y-4">
              {segments.map((segment, idx) => {
                const colors = [
                  'bg-emerald-500',
                  'bg-orange-500',
                  'bg-red-500',
                ];
                const color = colors[idx];
                const show = segment.name === 'Low Risk' || segment.percentage > (1 - riskThreshold) * 100;

                if (!show) return null;

                return (
                  <div
                    key={segment.name}
                    className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
                  >
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className={`h-3 w-3 rounded-full ${color}`} />
                          <h4 className="font-semibold text-white">
                            {segment.name}
                          </h4>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                          {segment.count} customers ({segment.percentage.toFixed(1)}%)
                        </p>
                      </div>
                      <div className="flex flex-col items-end">
                        <p className="text-xs font-medium text-slate-400">Risk Level</p>
                        <p className="text-2xl font-bold text-white">
                          {segment.percentage.toFixed(0)}%
                        </p>
                        <div className="mt-2 w-32 h-2 rounded-full bg-slate-700">
                          <div
                            className={`h-full rounded-full ${color}`}
                            style={{ width: `${Math.min(segment.percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overall Churn Metrics */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
              <p className="text-sm font-medium text-slate-400">Total Customers</p>
              <p className="mt-2 text-3xl font-bold text-white">
                {totalRecords}
              </p>
              <p className="mt-2 text-xs text-slate-400">in analysis</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
              <p className="text-sm font-medium text-slate-400">At-Risk Customers</p>
              <p className="mt-2 text-3xl font-bold text-orange-400">
                {atRiskCount}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {totalRecords > 0
                  ? ((atRiskCount / totalRecords) * 100).toFixed(1)
                  : 0}
                % of total
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
              <p className="text-sm font-medium text-slate-400">High Risk</p>
              <p className="mt-2 text-3xl font-bold text-red-400">
                {highRiskCount}
              </p>
              <p className="mt-2 text-xs text-slate-400">critical priority</p>
            </div>
          </div>

          {/* Retention Strategies */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Recommended Retention Strategies
            </h3>
            <div className="space-y-4">
              {retentionStrategies.map((strategy, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
                >
                  <div className="flex flex-col justify-between sm:flex-row sm:items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">
                        {strategy.name}
                      </h4>
                      <div className="mt-3 grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-slate-400">
                            Target Audience
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            {strategy.targetAudience}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-400">
                            Timeline
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            {strategy.timeline}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-col items-start space-y-2 sm:mt-0 sm:ml-6">
                      <div className="rounded bg-slate-700/50 px-3 py-1">
                        <p className="text-xs font-medium text-slate-400">
                          Expected Impact
                        </p>
                        <p className="text-sm font-semibold text-emerald-400">
                          {strategy.expectedImpact}
                        </p>
                      </div>
                      <div className="rounded bg-slate-700/50 px-3 py-1">
                        <p className="text-xs font-medium text-slate-400">
                          Investment
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {strategy.cost}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          {atRiskCount > 0 && (
            <div className="rounded-lg border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 p-6">
              <h3 className="mb-2 font-semibold text-emerald-400">Ready to Take Action?</h3>
              <p className="mb-4 text-slate-300">
                {atRiskCount} customers are at risk of churn. Implementing retention
                strategies could prevent significant revenue loss.
              </p>
              <button className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition-colors hover:bg-emerald-700">
                Create Retention Campaign
              </button>
            </div>
          )}
        </>
      )}

      {segments.length === 0 && !errors.length && (
        <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-8 text-center">
          <p className="text-slate-400">
            Upload a CSV file with customer data to analyze churn risk.
          </p>
        </div>
      )}
    </div>
  );
}
