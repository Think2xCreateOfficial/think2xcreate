import React from 'react';
import Modal from '../../../ui/Modal';
import { FileSpreadsheet } from 'lucide-react';

/**
 * Meta Ads Campaign Breakdown Modal Component
 * Renders exact campaign totals & rows from Meta Ads Manager (22–23 November 2026).
 */
export const MetaAdsExcelModal = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  const metrics = data?.summaryMetrics || {
    conversationsStarted: 96,
    totalSpent: '₹578.86',
    avgCostPerConversation: '₹6.03',
    checkoutsInitiated: '—',
  };

  const tableRows = data?.tableRows || [
    {
      campaign: 'every month plan 1',
      conversationsStarted: 47,
      costPerConversation: '₹8.25',
      amountSpent: '₹387.65',
      checkoutsInitiated: '—',
    },
    {
      campaign: 'Land 1 - Copy',
      conversationsStarted: 49,
      costPerConversation: '₹3.90',
      amountSpent: '₹191.21',
      checkoutsInitiated: '—',
    },
  ];

  const reportingPeriod = data?.reportingPeriodFull || '22 November 2026 – 23 November 2026';
  const filterApplied = data?.filterApplied || 'Had delivery';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Meta Ads Campaign Performance"
      subtitle={`Reporting period: ${reportingPeriod} • Filter: ${filterApplied}`}
      icon={FileSpreadsheet}
      maxWidth="max-w-5xl"
    >
      <div className="p-4 sm:p-8 space-y-6">
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-emerald-50/60 border border-emerald-200/80 p-4 rounded-2xl">
            <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider block mb-1">
              Messaging Conversations Started
            </span>
            <div className="text-2xl font-black text-emerald-700">{metrics.conversationsStarted}</div>
            <span className="text-xs font-semibold text-gray-600 mt-0.5 inline-block">Combined campaign total</span>
          </div>

          <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl">
            <span className="text-[10px] font-extrabold text-gray-600 uppercase tracking-wider block mb-1">
              Total Amount Spent
            </span>
            <div className="text-2xl font-black text-gray-900">{metrics.totalSpent}</div>
            <span className="text-xs font-semibold text-gray-600 mt-0.5 inline-block">{reportingPeriod}</span>
          </div>

          <div className="bg-yellow-50/70 border border-yellow-200/80 p-4 rounded-2xl">
            <span className="text-[10px] font-extrabold text-yellow-800 uppercase tracking-wider block mb-1">
              Avg. Cost per Messaging Conversation
            </span>
            <div className="text-2xl font-black text-yellow-700">{metrics.avgCostPerConversation}</div>
            <span className="text-xs font-semibold text-gray-600 mt-0.5 inline-block">Filter: {filterApplied}</span>
          </div>
        </div>

        {/* Campaign Breakdown Table */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="bg-gray-100 px-4 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-gray-700">
            <span>Campaign-Level Performance ({tableRows.length} Campaigns)</span>
            <span className="text-gray-500 font-semibold">{reportingPeriod}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-emerald-700 text-white font-black text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 border-r border-emerald-600">Campaign Name</th>
                  <th className="py-3 px-4 border-r border-emerald-600 text-right">Messaging Conversations Started</th>
                  <th className="py-3 px-4 border-r border-emerald-600 text-right">Cost per Messaging Conversation</th>
                  <th className="py-3 px-4 border-r border-emerald-600 text-right">Amount Spent</th>
                  <th className="py-3 px-4 text-right">Checkouts Initiated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 font-semibold text-gray-800 bg-white">
                {tableRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/70'}>
                    <td className="py-3 px-4 font-black text-gray-900 border-r border-gray-200 whitespace-nowrap">{row.campaign}</td>
                    <td className="py-3 px-4 border-r border-gray-200 text-right font-black text-emerald-700">{row.conversationsStarted}</td>
                    <td className="py-3 px-4 border-r border-gray-200 text-right">{row.costPerConversation}</td>
                    <td className="py-3 px-4 border-r border-gray-200 text-right font-bold text-gray-900">{row.amountSpent}</td>
                    <td className="py-3 px-4 text-right text-gray-400">{row.checkoutsInitiated}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-yellow-50/50 border-t-2 border-gray-300 font-black text-gray-900">
                  <td className="py-3 px-4 border-r border-gray-200">Total results</td>
                  <td className="py-3 px-4 border-r border-gray-200 text-right text-emerald-700">{metrics.conversationsStarted}</td>
                  <td className="py-3 px-4 border-r border-gray-200 text-right">{metrics.avgCostPerConversation} avg</td>
                  <td className="py-3 px-4 border-r border-gray-200 text-right">{metrics.totalSpent}</td>
                  <td className="py-3 px-4 text-right text-gray-400">{metrics.checkoutsInitiated}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-gray-50 border-t border-gray-100 p-4 -mx-4 sm:-mx-8 -mb-4 sm:-mb-8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-gray-500 font-semibold">
            Meta Ads Manager verified campaign metrics • Blank Checkouts initiated column left unpopulated.
          </span>
        </div>
      </div>
    </Modal>
  );
};

export default MetaAdsExcelModal;
