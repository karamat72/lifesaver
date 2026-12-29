import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, ShieldCheck, XCircle } from 'lucide-react';
import type { AvailabilityStatus, EmergencyLevel, RequestStatus } from '../types';

export const RequestStatusLabel: React.FC<{ status: RequestStatus }> = ({ status }) => {
  const styles: Record<RequestStatus, { cls: string; icon: React.ReactNode }> = {
    Pending: {
      cls: 'text-amber-800 bg-amber-50 border-amber-200',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    Approved: {
      cls: 'text-blue-900 bg-blue-50 border-blue-200',
      icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    Completed: {
      cls: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    Rejected: {
      cls: 'text-red-800 bg-red-50 border-red-200',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
  };
  const item = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded border whitespace-nowrap ${item.cls}`}
    >
      {item.icon}
      <span>{status}</span>
    </span>
  );
};

export const EmergencyLabel: React.FC<{ level: EmergencyLevel }> = ({ level }) => {
  const styles: Record<EmergencyLevel, string> = {
    Critical: 'text-red-700 font-semibold',
    Urgent: 'text-amber-700 font-semibold',
    Standard: 'text-slate-600 font-medium',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs whitespace-nowrap ${styles[level]}`}>
      {level === 'Critical' && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
      <span>{level}</span>
    </span>
  );
};

export const AvailabilityLabel: React.FC<{ status: AvailabilityStatus }> = ({ status }) => {
  const styles: Record<AvailabilityStatus, string> = {
    Available: 'text-emerald-700',
    'Available Soon': 'text-amber-700',
    Unavailable: 'text-slate-500',
  };
  return <span className={`text-xs font-semibold whitespace-nowrap ${styles[status]}`}>{status}</span>;
};
