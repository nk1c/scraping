
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { AuditReport, Severity } from '../types';

interface AuditDashboardProps {
  report: AuditReport;
}

const AuditDashboard: React.FC<AuditDashboardProps> = ({ report }) => {
  const chartData = [
    { name: 'Score', value: report.score },
    { name: 'Remaining', value: 100 - report.score }
  ];

  const COLORS = [
    report.score > 80 ? '#22c55e' : report.score > 50 ? '#eab308' : '#ef4444',
    '#f1f5f9'
  ];

  const criticalCount = report.issues.filter(i => i.severity === Severity.CRITICAL).length;
  const majorCount = report.issues.filter(i => i.severity === Severity.MAJOR).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Visual Score */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Puntuación General</h3>
        <div className="h-48 w-full relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={0}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-900">{report.score}</span>
            <span className="text-xs text-slate-500">de 100</span>
          </div>
        </div>
        <p className="mt-2 text-sm text-center font-medium text-slate-600">
          {report.score > 80 ? "¡Excelente accesibilidad!" : report.score > 50 ? "Necesita mejoras significativas." : "Crítico: Requiere atención inmediata."}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Problemas Críticos</p>
            <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
          </div>
          <div className="bg-red-50 p-2 rounded-lg text-red-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Problemas Mayores</p>
            <p className="text-3xl font-bold text-amber-500">{majorCount}</p>
          </div>
          <div className="bg-amber-50 p-2 rounded-lg text-amber-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Total Hallazgos</p>
            <p className="text-3xl font-bold text-blue-600">{report.issues.length}</p>
          </div>
          <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 font-medium mb-1">Fecha Auditoría</p>
            <p className="text-lg font-bold text-slate-900">{report.date}</p>
          </div>
          <div className="bg-slate-50 p-2 rounded-lg text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditDashboard;
