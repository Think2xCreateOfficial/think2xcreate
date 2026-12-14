import React, { useState } from 'react';
import { ArrowRight, FileSpreadsheet, Calendar, Filter } from 'lucide-react';
import MetaAdsExcelModal from './modals/MetaAdsExcelModal';
import { PROJECTS_MASTER } from '../../../utils/data/portfolioData';

/**
 * Meta Ads Campaign Performance Showcase Component
 * Displays verified Meta Ads Manager campaign results (22–23 November 2026)
 * without duplicating hierarchical ad-set/ad rows or fabricating outcomes.
 */
export const AdsShowcase = ({ className = '', showViewAll = true }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const adsProject = PROJECTS_MASTER.find((p) => p.serviceId === 'meta-ads-management') || {};
  const metrics = adsProject.summaryMetrics || {
    conversationsStarted: 96,
    totalSpent: '₹578.86',
    avgCostPerConversation: '₹6.03',
    checkoutsInitiated: '—',
  };
  const tableRows = adsProject.tableRows || [];
  const reportingPeriod = adsProject.reportingPeriod || '22–23 November 2026';
  const filterApplied = adsProject.filterApplied || 'Had delivery';

  return (
    <>
      <div className={`bg-white border border-gray-200/80 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xs mb-4 ${className}`}>
        {/* ── Section Header ─────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 border-b border-gray-100 pb-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-800 font-black text-sm flex items-center justify-center flex-shrink-0 mt-1">
              03
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight uppercase">
                META ADS CAMPAIGN PERFORMANCE
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed mt-0.5">
                {adsProject.description || 'Verified campaign-level Meta Ads messaging results from Meta Ads Manager.'}
              </p>
            </div>
          </div>

          {showViewAll && (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-extrabold text-gray-700 hover:text-yellow-600 flex items-center gap-1.5 transition-colors self-start sm:self-center cursor-pointer shrink-0"
            >
              <span>View Full Report</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ── Campaign Context & Breakdown Grid ──────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-6">
          {/* LEFT: Report Summary Card */}
          <div className="lg:col-span-4 bg-gray-50/80 border border-gray-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-md flex-shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-gray-900 leading-tight">
                    Meta Ads Report
                  </h4>
                  <span className="text-[11px] font-bold text-gray-500">
                    Campaign-Level Breakdown
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-5 text-xs text-gray-700 bg-white border border-gray-200/70 rounded-xl p-3.5">
                <div className="flex items-center gap-2 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-yellow-600 shrink-0" />
                  <span>Reporting period: <strong className="text-gray-900">{reportingPeriod}</strong></span>
                </div>
                <div className="flex items-center gap-2 font-semibold">
                  <Filter className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Filter applied: <strong className="text-gray-900">{filterApplied}</strong></span>
                </div>
              </div>

              <ul className="space-y-1.5 text-xs text-gray-700 font-semibold mb-6">
                <li>• {metrics.conversationsStarted} messaging conversations started</li>
                <li>• {metrics.totalSpent} total ad spend</li>
                <li>• {metrics.avgCostPerConversation} average cost per messaging conversation</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Open Campaign Report</span>
            </button>
          </div>

          {/* RIGHT: Clean Campaign Breakdown Table (Responsive) */}
          <div className="lg:col-span-8 bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-emerald-800 text-white font-extrabold uppercase text-[10px] tracking-wider">
                    <th className="py-3.5 px-4">Campaign Name</th>
                    <th className="py-3.5 px-4 text-right">Messaging Conversations Started</th>
                    <th className="py-3.5 px-4 text-right">Cost / Conversation</th>
                    <th className="py-3.5 px-4 text-right">Amount Spent</th>
                    <th className="py-3.5 px-4 text-right">Checkouts Initiated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                  {tableRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-yellow-50/40 transition-colors">
                      <td className="py-3.5 px-4 font-extrabold text-gray-900">{row.campaign}</td>
                      <td className="py-3.5 px-4 text-right font-black text-emerald-700">
                        {row.conversationsStarted}
                      </td>
                      <td className="py-3.5 px-4 text-right">{row.costPerConversation}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-gray-900">{row.amountSpent}</td>
                      <td className="py-3.5 px-4 text-right text-gray-400">{row.checkoutsInitiated}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-50 border-t-2 border-gray-200 font-black text-gray-900">
                    <td className="py-3.5 px-4">Total results ({tableRows.length} campaigns)</td>
                    <td className="py-3.5 px-4 text-right text-emerald-700">{metrics.conversationsStarted}</td>
                    <td className="py-3.5 px-4 text-right">{metrics.avgCostPerConversation} avg</td>
                    <td className="py-3.5 px-4 text-right">{metrics.totalSpent}</td>
                    <td className="py-3.5 px-4 text-right text-gray-400">{metrics.checkoutsInitiated}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="px-4 py-2.5 bg-gray-50/70 border-t border-gray-100 text-[11px] text-gray-500 font-medium">
              Checkouts initiated is shown as blank (—) where no value was displayed in the source report.
            </div>
          </div>
        </div>

        {/* ── 3 Summary Metric Cards (Strict Verified Totals) ────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">
              Messaging Conversations Started
            </span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700">
              {metrics.conversationsStarted}
            </div>
            <span className="text-[11px] font-semibold text-gray-500 mt-0.5 inline-block">
              Combined total ({reportingPeriod})
            </span>
          </div>

          <div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">
              Total Ad Spend
            </span>
            <div className="text-2xl sm:text-3xl font-black text-gray-900">
              {metrics.totalSpent}
            </div>
            <span className="text-[11px] font-semibold text-gray-500 mt-0.5 inline-block">
              Filter: {filterApplied}
            </span>
          </div>

          <div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-4 text-center">
            <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">
              Average Cost per Conversation
            </span>
            <div className="text-2xl sm:text-3xl font-black text-yellow-600">
              {metrics.avgCostPerConversation}
            </div>
            <span className="text-[11px] font-semibold text-gray-500 mt-0.5 inline-block">
              Across 2 active campaigns
            </span>
          </div>
        </div>
      </div>

      {/* Meta Ads Detailed Breakdown Modal */}
      <MetaAdsExcelModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={adsProject}
      />
    </>
  );
};

export default AdsShowcase;
