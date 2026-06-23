
import React from 'react';
import { AuditIssue, Severity } from '../types';

interface IssueCardProps {
  issue: AuditIssue;
}

const IssueCard: React.FC<IssueCardProps> = ({ issue }) => {
  const getSeverityStyles = (severity: Severity) => {
    switch (severity) {
      case Severity.CRITICAL:
        return "bg-red-100 text-red-700 border-red-200";
      case Severity.MAJOR:
        return "bg-amber-100 text-amber-700 border-amber-200";
      case Severity.MINOR:
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getSeverityLabel = (severity: Severity) => {
    switch (severity) {
      case Severity.CRITICAL: return "Crítico";
      case Severity.MAJOR: return "Mayor";
      case Severity.MINOR: return "Menor";
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <h4 className="text-lg font-bold text-slate-900 flex-1">{issue.title}</h4>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getSeverityStyles(issue.severity)}`}>
            {getSeverityLabel(issue.severity)}
          </span>
        </div>
        
        <div className="space-y-4">
          <div>
            <h5 className="text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Recomendación</h5>
            <p className="text-slate-700 text-sm leading-relaxed">{issue.recommendation}</p>
          </div>
          
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
            <h5 className="text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Elemento Afectado</h5>
            <code className="text-xs text-blue-600 font-mono break-all">{issue.affectedElement}</code>
          </div>
        </div>
      </div>
      <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex justify-between items-center">
        <span className="text-xs text-slate-500 font-medium">Referencia WCAG 2.1 AA</span>
        <button className="text-blue-600 hover:text-blue-700 text-xs font-bold flex items-center gap-1">
          Ver Detalles
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default IssueCard;
