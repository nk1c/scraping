
import React from 'react';

interface HeaderProps {
  onReset: () => void;
  onNavigate: (view: 'audit' | 'pricing' | 'guides' | 'login') => void;
  currentView: 'audit' | 'pricing' | 'guides' | 'login';
  onShowOnboarding: () => void;
  userEmail?: string | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  onReset, 
  onNavigate, 
  currentView, 
  onShowOnboarding,
  userEmail,
  onLogout
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => {
            onReset();
            onNavigate('audit');
          }}
        >
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">
            AccessAudit<span className="text-blue-600 font-extrabold text-lg">Pro</span>
          </span>
        </div>
        
        {/* LINKS AND USER CONTROLS */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="flex items-center gap-3 sm:gap-6">
            <button 
              onClick={() => onNavigate('audit')}
              className={`text-sm font-bold transition-colors px-1 py-1 ${
                currentView === 'audit' 
                  ? "text-blue-600 border-b-2 border-blue-600" 
                  : "text-slate-500 hover:text-blue-600"
              }`}
            >
              Auditoría
            </button>
            <button 
              onClick={() => onNavigate('pricing')}
              className={`text-sm font-bold transition-colors px-1 py-1 ${
                currentView === 'pricing' 
                  ? "text-blue-600 border-b-2 border-blue-600" 
                  : "text-slate-500 hover:text-blue-600"
              }`}
            >
              Precios
            </button>
            <button 
              onClick={() => onNavigate('guides')}
              className={`text-sm font-bold transition-colors px-1 py-1 ${
                currentView === 'guides' 
                  ? "text-blue-600 border-b-2 border-blue-600" 
                  : "text-slate-500 hover:text-blue-600"
              }`}
            >
              Guías
            </button>
          </nav>

          <div className="h-6 w-px bg-slate-200 hidden xs:block"></div>

          {/* Quick guide tutorial button */}
          <button
            onClick={onShowOnboarding}
            className="hidden xs:flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-xs font-bold transition-all"
            title="Ver la guía general de inducción"
          >
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M12 17h.01" />
            </svg>
            Guía de Inicio
          </button>

          {/* User authenticated vs standard Log In triggers */}
          {userEmail ? (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex flex-col items-end text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Miembro Activo</span>
                <span className="text-xs font-bold text-slate-700 truncate max-w-[140px]" title={userEmail}>
                  {userEmail.split('@')[0]}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow">
                {userEmail.charAt(0).toUpperCase()}
              </div>
              <button 
                onClick={onLogout}
                className="text-slate-400 hover:text-red-600 transition-colors p-1"
                title="Cerrar Sesión"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentView === 'login'
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              Iniciar Sesión
            </button>
          )}

        </div>
      </div>
    </header>
  );
};

export default Header;

