'use client';

import { useState } from 'react';
import CSVUploader from './CSVUploader';
import { normalizeData } from '@/lib/csvParser';

interface ROIProject {
  project_name: string;
  investment: number;
  returns: number;
  timeframe_months: number;
  roi: number;
  monthlyROI: number;
  paybackMonths: number;
}

export default function ROICalculator() {
  const [projects, setProjects] = useState<ROIProject[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const handleDataLoaded = (data: Record<string, unknown>[]) => {
    const normalized = normalizeData(data, 'roiCalculator');
    const parsedProjects = normalized.map((row) => {
      const investment = Number(row.investment) || 0;
      const returns = Number(row.returns) || 0;
      const timeframe_months = Number(row.timeframe_months) || 1;
      const roi = investment > 0 ? ((returns - investment) / investment) * 100 : 0;
      const monthlyROI = roi / timeframe_months;
      const paybackMonths =
        investment > 0 && returns > investment
          ? investment / ((returns - investment) / timeframe_months)
          : 0;

      return {
        project_name: String(row.project_name || 'Unnamed'),
        investment,
        returns,
        timeframe_months,
        roi,
        monthlyROI,
        paybackMonths,
      };
    });

    setProjects(parsedProjects.sort((a, b) => b.roi - a.roi));
    setErrors([]);
  };

  const bestProject = projects.length > 0 ? projects[0] : null;
  const totalInvestment = projects.reduce((sum, p) => sum + p.investment, 0);
  const totalReturns = projects.reduce((sum, p) => sum + p.returns, 0);
  const avgROI =
    projects.length > 0
      ? (projects.reduce((sum, p) => sum + p.roi, 0) / projects.length).toFixed(1)
      : '0';

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">ROI Calculator</h2>
        <p className="mt-2 text-slate-400">
          Upload investment data and analyze returns across multiple projects and initiatives
        </p>
      </div>

      {/* CSV Uploader */}
      <CSVUploader
        toolType="roiCalculator"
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

      {/* Portfolio Overview */}
      {projects.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-6 font-semibold text-white">Portfolio Overview</h3>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 p-4 border border-emerald-500/30">
              <p className="text-xs font-medium text-emerald-400">Projects</p>
              <p className="mt-2 text-3xl font-bold text-emerald-400">
                {projects.length}
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-4 border border-blue-500/30">
              <p className="text-xs font-medium text-blue-400">Total Investment</p>
              <p className="mt-2 text-3xl font-bold text-blue-400">
                ${(totalInvestment / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-4 border border-purple-500/30">
              <p className="text-xs font-medium text-purple-400">Avg ROI</p>
              <p className="mt-2 text-3xl font-bold text-purple-400">
                {avgROI}%
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-4 border border-orange-500/30">
              <p className="text-xs font-medium text-orange-400">Total Returns</p>
              <p className="mt-2 text-3xl font-bold text-orange-400">
                ${(totalReturns / 1000).toFixed(0)}K
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Best Performing Project Highlight */}
      {bestProject && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6">
          <h3 className="mb-4 font-semibold text-white">Top Performer</h3>
          <div className="flex flex-col items-start justify-between sm:flex-row sm:items-center">
            <div className="flex-1">
              <h4 className="text-xl font-bold text-emerald-400">
                {bestProject.project_name}
              </h4>
              <p className="mt-2 text-slate-300">
                Highest ROI: <span className="font-bold">{bestProject.roi.toFixed(1)}%</span>
              </p>
            </div>
            <div className="mt-4 grid gap-4 grid-cols-3 sm:mt-0">
              <div>
                <p className="text-xs font-medium text-slate-400">Payback</p>
                <p className="text-xl font-bold text-white">
                  {bestProject.paybackMonths.toFixed(1)} mo
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Monthly</p>
                <p className="text-xl font-bold text-emerald-400">
                  {bestProject.monthlyROI.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Net Profit</p>
                <p className="text-xl font-bold text-white">
                  ${(bestProject.returns - bestProject.investment).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Comparison */}
      {projects.length > 0 && (
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Project Comparison ({projects.length} projects)
          </h3>
          <div className="space-y-3">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
              >
                <div className="flex flex-col items-start justify-between sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">
                      {project.project_name}
                    </h4>
                    <p className="mt-1 text-sm text-slate-400">
                      ${project.investment.toLocaleString()} investment over{' '}
                      {project.timeframe_months} months
                    </p>
                  </div>
                  <div className="mt-4 grid gap-4 grid-cols-3 sm:mt-0">
                    <div>
                      <p className="text-xs font-medium text-slate-400">ROI</p>
                      <p className="text-xl font-bold text-emerald-400">
                        {project.roi.toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400">Returns</p>
                      <p className="text-xl font-bold text-white">
                        ${project.returns.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400">Monthly</p>
                      <p className="text-xl font-bold text-blue-400">
                        {project.monthlyROI.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                    style={{ width: `${Math.min(project.roi / 5, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Insights */}
      {projects.length > 0 && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-4 font-semibold text-white">Key Insights</h3>
          <ul className="space-y-3">
            {bestProject && (
              <>
                <li className="flex items-start space-x-3">
                  <span className="mt-1 text-emerald-400">✓</span>
                  <span className="text-slate-300">
                    {bestProject.project_name} delivers the highest ROI at{' '}
                    <strong>{bestProject.roi.toFixed(1)}%</strong>
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="mt-1 text-emerald-400">✓</span>
                  <span className="text-slate-300">
                    Average payback period across portfolio:{' '}
                    <strong>
                      {(
                        projects.reduce((sum, p) => sum + p.paybackMonths, 0) /
                        projects.length
                      ).toFixed(1)}
                      months
                    </strong>
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="mt-1 text-blue-400">→</span>
                  <span className="text-slate-300">
                    Total portfolio net profit:{' '}
                    <strong>${(totalReturns - totalInvestment).toLocaleString()}</strong>
                  </span>
                </li>
              </>
            )}
            {projects.length > 1 && (
              <li className="flex items-start space-x-3">
                <span className="mt-1 text-purple-400">◆</span>
                <span className="text-slate-300">
                  Diversification across {projects.length} projects reduces risk
                </span>
              </li>
            )}
          </ul>
        </div>
      )}

      {projects.length === 0 && !errors.length && (
        <div className="rounded-lg border border-slate-700/50 bg-slate-800/30 p-8 text-center">
          <p className="text-slate-400">
            Upload a CSV file with investment data to analyze ROI across your
            projects.
          </p>
        </div>
      )}
    </div>
  );
}
