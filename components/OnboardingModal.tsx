import React, { useState } from 'react';

interface OnboardingModalProps {
  onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "¡Bienvenido a AccessAudit Pro!",
      description: "Tu plataforma inteligente de accesibilidad web diseñada para que tu sitio sea inclusivo, rápido, y cumpla con las normativas globales de WCAG 2.1.",
      icon: (
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center p-4 shadow-inner mb-6 mx-auto animate-pulse">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </div>
      ),
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "¿Cómo funciona la IA?",
      description: "Analizamos estática e interactivamente la estructura del sitio utilizando modelos avanzados de Gemini con búsqueda sincronizada para simular lectores de pantalla, lectores braille y navegación por teclado en tiempo real.",
      icon: (
        <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center p-4 shadow-inner mb-6 mx-auto animate-pulse">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
      ),
      color: "from-indigo-500 to-purple-600"
    },
    {
      title: "Categorías de Severidad",
      description: "Nuestros reportes agrupan los errores en tres niveles críticos: Crítico (bloquea la navegación), Mayor (dificulta el uso) y Menor (desviación de mejores prácticas) para optimizar tus prioridades de corrección.",
      icon: (
        <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center p-4 shadow-inner mb-6 mx-auto">
          <div className="flex gap-1 items-end">
            <div className="w-3 h-6 bg-blue-500 rounded-t"></div>
            <div className="w-3 h-10 bg-amber-500 rounded-t"></div>
            <div className="w-3 h-14 bg-rose-600 rounded-t animate-bounce"></div>
          </div>
        </div>
      ),
      color: "from-purple-500 to-rose-600"
    },
    {
      title: "Soluciones Técnicas Claras",
      description: "No solo te mostramos los problemas, te ofrecemos las líneas exactas de código, el elemento afectado y la recomendación técnica lista para que tu equipo de desarrollo pueda solucionar las fallas de inmediato.",
      icon: (
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center p-4 shadow-inner mb-6 mx-auto animate-pulse">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
      ),
      color: "from-rose-500 to-emerald-600"
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      localStorage.setItem('onboarding_passed', 'true');
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('onboarding_passed', 'true');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col transition-all duration-300">
        
        {/* Progress bar */}
        <div className="h-1.5 w-full bg-slate-100 flex">
          {steps.map((_, idx) => (
            <div 
              key={idx}
              className={`h-full flex-grow transition-all duration-500 ${
                idx <= currentStep ? "bg-gradient-to-r from-blue-600 to-indigo-600" : "bg-transparent"
              }`}
            />
          ))}
        </div>

        {/* Skip button top right */}
        <button 
          onClick={handleSkip} 
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold text-sm tracking-wide z-10 px-3 py-1.5 bg-slate-100/50 hover:bg-slate-100 rounded-full transition-all"
        >
          Saltar guia
        </button>

        {/* Body content */}
        <div className="p-8 text-center flex-grow flex flex-col justify-center">
          <div className="mb-2">
            {steps[currentStep].icon}
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4 tracking-tight leading-none">
            {steps[currentStep].title}
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
            {steps[currentStep].description}
          </p>
        </div>

        {/* Navigation Footer */}
        <div className="px-8 py-6 bg-slate-50 border-t border-slate-150 flex items-center justify-between">
          {/* Back button */}
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 font-bold text-sm transition-all py-2 px-4 rounded-xl ${
              currentStep === 0 
                ? "text-slate-300 pointer-events-none" 
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>

          {/* Indicators container */}
          <div className="flex gap-2">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentStep 
                    ? "bg-blue-600 w-6" 
                    : "bg-slate-300 hover:bg-slate-400"
                }`}
                title={`Ir al paso ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next / Finished button */}
          <button
            onClick={handleNext}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:opacity-95 transition-all text-center leading-none"
          >
            {currentStep === steps.length - 1 ? "Entendido" : "Siguiente"}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};

export default OnboardingModal;
