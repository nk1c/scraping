
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AuditDashboard from './components/AuditDashboard';
import IssueCard from './components/IssueCard';
import OnboardingModal from './components/OnboardingModal';
import PricingSection from './components/PricingSection';
import GuidesSection from './components/GuidesSection';
import LoginSection from './components/LoginSection';
import { performAudit } from './services/geminiService';
import { AppState } from './types';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [currentView, setCurrentView] = useState<'audit' | 'pricing' | 'guides' | 'login'>('audit');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('user_assigned_email'));

  const [state, setState] = useState<AppState>({
    report: null,
    isLoading: false,
    error: null,
  });

  // Automatically trigger onboarding on first load
  useEffect(() => {
    const passedOnboarding = localStorage.getItem('onboarding_passed') === 'true';
    if (!passedOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const report = await performAudit(url);
      setState({ report, isLoading: false, error: null });
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: err.message || "Algo salió mal. Por favor intente de nuevo." 
      }));
    }
  };

  const handleReset = () => {
    setState({ report: null, isLoading: false, error: null });
    setUrl('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onReset={handleReset} 
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          // Reset general errors on navigation
          setState(prev => ({ ...prev, error: null }));
        }}
        onShowOnboarding={() => setShowOnboarding(true)}
        userEmail={userEmail}
        onLogout={() => {
          localStorage.removeItem('user_assigned_email');
          setUserEmail(null);
          setCurrentView('audit');
        }}
      />
      
      <main className="flex-grow">
        {/* Onboarding Trigger Alert */}
        {userEmail && (
          <div className="bg-emerald-50 border-b border-emerald-100 text-emerald-800 text-xs py-2 px-4 font-semibold text-center flex items-center justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Has iniciado sesión con éxito como <strong>{userEmail}</strong>. Tienes acceso Pro ilimitado.
          </div>
        )}

        {/* Dynamic Views Rendering */}
        {currentView === 'pricing' && (
          <PricingSection 
            onSelectPlan={(planName) => {
              if (!userEmail) {
                alert(`Has seleccionado el plan "${planName}". Por favor, inicia sesión para continuar con tu suscripción.`);
                setCurrentView('login');
              } else {
                alert(`¡Felicitaciones! Tu cuenta (${userEmail}) ha quedado vinculada exitosamente bajo el plan "${planName}".`);
                setCurrentView('audit');
              }
            }}
          />
        )}

        {currentView === 'guides' && (
          <GuidesSection />
        )}

        {currentView === 'login' && (
          <LoginSection 
            onLoginSuccess={(email) => {
              localStorage.setItem('user_assigned_email', email);
              setUserEmail(email);
              setCurrentView('audit');
            }}
            onCancel={() => {
              setCurrentView('audit');
            }}
          />
        )}

        {currentView === 'audit' && (
          <>
            {!state.report ? (
              /* Landing Page / Hero Section */
              <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 text-center">
                <div 
                  onClick={() => setShowOnboarding(true)}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-semibold mb-6 cursor-pointer transition-all"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Nuevo: Análisis de WCAG 2.1 con Inteligencia Artificial. ¡Tomar tutorial!
                </div>
                
                <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                  Auditoría de Accesibilidad Web <br />
                  <span className="text-blue-600 font-black">Fácil y Rápida</span>
                </h1>
                
                <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
                  Descubre qué tan inclusivo es tu sitio web. Evita sanciones legales, 
                  mejora tu posicionamiento SEO y asegura que todos puedan navegar tu contenido sin barreras.
                </p>

                <form onSubmit={handleAudit} className="max-w-3xl mx-auto relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
                  <div className="relative flex flex-col sm:flex-row gap-4 p-2 bg-white rounded-2xl border border-slate-200 shadow-xl">
                    <div className="flex-grow relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <input
                        type="url"
                        required
                        placeholder="Introduce tu URL (ej. https://tuweb.com)"
                        className="w-full pl-12 pr-4 py-4 bg-transparent outline-none text-slate-800 placeholder:text-slate-400 text-lg font-medium"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={state.isLoading}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 min-w-[180px] disabled:bg-blue-300"
                    >
                      {state.isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Auditan...
                        </>
                      ) : (
                        <>
                          Auditar Sitio
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                  {state.error && (
                    <div className="mt-4 p-4 bg-red-50 text-red-700 border border-red-100 rounded-xl text-sm font-medium animate-bounce flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {state.error}
                    </div>
                  )}
                </form>

                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900">Cumplimiento Legal</h3>
                    <p className="text-slate-500 text-sm">Evita costosas multas por incumplimiento de normativas de accesibilidad (ADA, WCAG).</p>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900">Impulso SEO</h3>
                    <p className="text-slate-500 text-sm">Los buscadores premian los sitios web accesibles y bien estructurados con mejores rankings.</p>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900">Mayor Alcance</h3>
                    <p className="text-slate-500 text-sm">Abre tus puertas a más de 1.000 millones de personas que viven con algún tipo de discapacidad.</p>
                  </div>
                </div>
              </div>
            ) : (
              /* Report Page */
              <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                  <div>
                    <button 
                      onClick={handleReset}
                      className="flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-blue-600 mb-4 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Volver a nueva auditoría
                    </button>
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Informe de Accesibilidad</h1>
                    <p className="text-slate-500 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      Análisis completo para: <span className="font-bold text-blue-600 truncate max-w-xs sm:max-w-md">{state.report.url}</span>
                    </p>
                  </div>
                  <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Descargar Reporte (PDF)
                  </button>
                </div>

                <AuditDashboard report={state.report} />

                <div className="bg-blue-600 text-white p-8 rounded-2xl mb-12 flex flex-col md:flex-row items-center gap-8 shadow-xl">
                  <div className="bg-blue-500/50 p-4 rounded-full">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.364-6.364l-.707-.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5z" />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-2">Resumen Ejecutivo</h3>
                    <p className="text-blue-50 opacity-90 leading-relaxed max-w-4xl">
                      {state.report.summary}
                    </p>
                  </div>
                </div>

                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-black text-slate-900">Hallazgos Principales</h3>
                    <div className="flex gap-2">
                      <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-600 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                        </svg>
                        Severidad
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {state.report.issues.map((issue, idx) => (
                      <IssueCard key={idx} issue={issue} />
                    ))}
                  </div>
                </section>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />

      {/* Onboarding Dialog modal element with animation layer */}
      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  );
};

export default App;
