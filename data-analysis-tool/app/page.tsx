'use client';

import { useState } from 'react';
import CustomerSegmentation from '@/components/CustomerSegmentation';
import MarketBasketAnalysis from '@/components/MarketBasketAnalysis';
import ROICalculator from '@/components/ROICalculator';
import ChurnPrediction from '@/components/ChurnPrediction';
import CompetitiveAnalysis from '@/components/CompetitiveAnalysis';

type TabType = 'home' | 'segmentation' | 'basket' | 'roi' | 'churn' | 'competitive';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 glass-effect border-b border-slate-700/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
                <span className="text-sm font-bold text-white">DA</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">DataAnalytics</span>
                <span className="text-xs text-blue-400 font-semibold">Pro</span>
              </div>
            </div>
            <div className="hidden space-x-1 sm:flex">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-4 py-2 rounded-lg font-medium transition-all btn-transition ${
                  activeTab === 'home'
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-slate-100'
                }`}
              >
                Home
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Home / Hero Section */}
      {activeTab === 'home' && (
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8 inline-block animate-fadeInUp">
              <div className="rounded-full bg-blue-500/10 px-4 py-1.5 border border-blue-500/20">
                <span className="text-sm font-semibold text-blue-400">✨ Premium Analytics Platform</span>
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              Advanced Data <span className="gradient-text">Analysis</span> Tools
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              Unlock insights, optimize decisions, and drive growth with our comprehensive suite of analytics tools designed for enterprise-grade performance
            </p>

            {/* Tools Grid */}
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Combined Analytics Card */}
              <div className="animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <button
                  onClick={() => setActiveTab('segmentation')}
                  className="group relative h-full w-full rounded-2xl overflow-hidden text-left transition-all duration-500 hover:scale-105"
                >
                  {/* Premium background layers */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 border border-slate-700/60" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-400/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

                  {/* Animated accent lines */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Glow effect */}
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full filter blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                  <div className="relative z-10 p-8 flex flex-col h-full">
                    <div className="mb-6 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500" />
                      <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-400/30 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                        <span className="text-3xl">📊</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-300">
                      Core Analytics Suite
                    </h2>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 flex-grow">
                      Customer Segmentation, Market Basket Analysis & ROI Calculator - All in one powerful dashboard
                    </p>
                    <div className="mt-6 flex items-center text-blue-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-2 transition-all duration-300">
                      Explore <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Churn Prediction Card */}
              <div className="animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                <button
                  onClick={() => setActiveTab('churn')}
                  className="group relative h-full w-full rounded-2xl overflow-hidden text-left transition-all duration-500 hover:scale-105"
                >
                  {/* Premium background layers */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 border border-slate-700/60" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/20 via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-orange-500/0 via-orange-400/20 to-amber-500/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

                  {/* Animated accent lines */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Glow effect */}
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/20 rounded-full filter blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                  <div className="relative z-10 p-8 flex flex-col h-full">
                    <div className="mb-6 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-400 rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500" />
                      <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-400/30 transform group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500">
                        <span className="text-3xl">⚠️</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-300 group-hover:to-amber-300 group-hover:bg-clip-text transition-all duration-300">
                      Churn Prediction
                    </h2>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 flex-grow">
                      Identify at-risk customers before they leave
                    </p>
                    <div className="mt-6 flex items-center text-orange-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-2 transition-all duration-300">
                      Analyze <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Competitive Analysis Card */}
              <div className="animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                <button
                  onClick={() => setActiveTab('competitive')}
                  className="group relative h-full w-full rounded-2xl overflow-hidden text-left transition-all duration-500 hover:scale-105"
                >
                  {/* Premium background layers */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800/60 via-slate-800/40 to-slate-900/60 border border-slate-700/60" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500/0 via-purple-400/20 to-pink-500/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

                  {/* Animated accent lines */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Glow effect */}
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full filter blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                  <div className="relative z-10 p-8 flex flex-col h-full">
                    <div className="mb-6 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500" />
                      <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-400/30 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                        <span className="text-3xl">🎯</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-pink-300 group-hover:bg-clip-text transition-all duration-300">
                      Competitive Analysis
                    </h2>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 flex-grow">
                      Benchmark against competitors and find opportunities
                    </p>
                    <div className="mt-6 flex items-center text-purple-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transform group-hover:translate-x-2 transition-all duration-300">
                      Compare <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-16 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-blue-600/10 p-8 backdrop-blur-sm card-hover animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-xl font-bold text-white">Ready to transform your data?</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">
                Select any tool above to begin your analysis and unlock actionable insights
              </p>
              <div className="mt-6 flex gap-4 flex-wrap">
                <button
                  onClick={() => setActiveTab('segmentation')}
                  className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-semibold transition-all btn-transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 focus-ring"
                >
                  Get Started
                </button>
                <button className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 font-semibold transition-all btn-transition hover:border-slate-500 hover:bg-slate-800/50 hover:text-slate-100 focus-ring">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tools Section */}
      <div className={activeTab !== 'home' ? 'block' : 'hidden'}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Tabs for Core Analytics Suite */}
          {(activeTab === 'segmentation' || activeTab === 'basket' || activeTab === 'roi') && (
            <div className="mb-12">
              <div className="flex overflow-x-auto space-x-1 border-b border-slate-700/50 pb-0">
                <button
                  onClick={() => setActiveTab('segmentation')}
                  className={`px-5 py-3 font-medium transition-all whitespace-nowrap relative ${
                    activeTab === 'segmentation'
                      ? 'text-blue-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Customer Segmentation
                  {activeTab === 'segmentation' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('basket')}
                  className={`px-5 py-3 font-medium transition-all whitespace-nowrap relative ${
                    activeTab === 'basket'
                      ? 'text-blue-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Market Basket Analysis
                  {activeTab === 'basket' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('roi')}
                  className={`px-5 py-3 font-medium transition-all whitespace-nowrap relative ${
                    activeTab === 'roi'
                      ? 'text-blue-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  ROI Calculator
                  {activeTab === 'roi' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('home')}
                  className="ml-auto px-5 py-3 font-medium text-slate-400 transition-colors hover:text-slate-300 hover:bg-slate-800/30 rounded-lg"
                >
                  ← Home
                </button>
              </div>
            </div>
          )}

          {/* Churn Prediction Back Button */}
          {activeTab === 'churn' && (
            <div className="mb-12">
              <button
                onClick={() => setActiveTab('home')}
                className="font-medium text-slate-400 transition-all hover:text-slate-300 hover:bg-slate-800/30 px-4 py-2 rounded-lg"
              >
                ← Back to Home
              </button>
            </div>
          )}

          {/* Competitive Analysis Back Button */}
          {activeTab === 'competitive' && (
            <div className="mb-12">
              <button
                onClick={() => setActiveTab('home')}
                className="font-medium text-slate-400 transition-all hover:text-slate-300 hover:bg-slate-800/30 px-4 py-2 rounded-lg"
              >
                ← Back to Home
              </button>
            </div>
          )}

          {/* Tool Content */}
          {activeTab === 'segmentation' && <CustomerSegmentation />}
          {activeTab === 'basket' && <MarketBasketAnalysis />}
          {activeTab === 'roi' && <ROICalculator />}
          {activeTab === 'churn' && <ChurnPrediction />}
          {activeTab === 'competitive' && <CompetitiveAnalysis />}
        </div>
      </div>
    </div>
  );
}
