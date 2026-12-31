import React from 'react';

// Shared Tailwind class tokens used across the Admin Panel for a cohesive design
export const adminCardCls =
  'flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md';

export const btnPrimaryCls =
  'inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-0 bg-teal-brand px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover disabled:cursor-not-allowed disabled:opacity-60';

export const btnDangerCls =
  'inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60';

export const btnSecondaryCls =
  'inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60';

export const gridCls = 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3';

// Reusable modal dialog used for details, confirmations, and error messages in the Admin Panel
export const AdminModal = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-[1000] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
  >
    <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
      {title && (
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
          <h4 className="font-bricolage m-0 text-lg font-bold text-teal-brand">{title}</h4>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border-0 bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
          >
            <i className="fa fa-times"></i>
          </button>
        </div>
      )}
      <div className="max-h-[70vh] overflow-y-auto px-5 py-4 text-sm leading-relaxed text-slate-700 [overflow-wrap:break-word]">
        {children}
      </div>
      <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-5 py-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-0 bg-teal-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
        >
          Close <i className="fa fa-times"></i>
        </button>
      </div>
    </div>
  </div>
);

// Reusable centered loading indicator for Admin Panel data fetches
export const LoadingState = ({ label = 'Loading...' }) => (
  <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-8 text-slate-500">
    <i className="fa fa-spinner fa-spin text-3xl text-teal-brand"></i>
    <p className="m-0 text-sm font-medium">{label}</p>
  </div>
);

// Reusable empty-state placeholder shown when an admin section has no records
export const EmptyState = ({ icon = 'fa-paw', message }) => (
  <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-teal-border bg-white/80 p-8 text-center">
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-xl text-teal-brand">
      <i className={`fa ${icon}`}></i>
    </span>
    <p className="m-0 text-sm font-semibold text-slate-600">{message}</p>
  </div>
);

// Reusable compact key-value metadata row inside admin cards
export const InfoRow = ({ icon, label, value, truncate = false }) => (
  <div className="flex items-start gap-2.5 text-[13px] leading-snug">
    <i className={`fa ${icon} mt-0.5 w-3.5 shrink-0 text-center text-teal-brand/70`}></i>
    <span className="min-w-0 flex-1 text-slate-700">
      <span className="font-semibold text-slate-900">{label}: </span>
      <span className={truncate ? 'block truncate text-slate-600' : 'text-slate-600 [overflow-wrap:anywhere]'}>
        {value}
      </span>
    </span>
  </div>
);
