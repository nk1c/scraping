import React, { useState } from 'react';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: "Básico (Gratuito)",
      description: "Ideal para desarrolladores independientes o proyectos pequeños buscando validar accesibilidad elemental.",
      price: 0,
      features: [
        "3 auditorías web completas al mes",
        "Validación automatizada de WCAG 2.1 (AA)",
        "Detección de problemas de contraste y color",
        "Visualización web de hallazgos",
        "Soporte comunitario en foros"
      ],
      cta: "Empezar Gratis",
      popular: false,
      color: "border-slate-200 bg-white"
    },
    {
      name: "Pro Developer",
      description: "El balance perfecto para profesionales y agencias digitales que requieren descargas y análisis asistido ilimitado.",
      price: billingPeriod === 'monthly' ? 49 : 39,
      features: [
        "Auditorías web ilimitadas",
        "Descarga de Reportes en PDF de alta fidelidad",
        "IA avanzada con Google Search Grounding integrada",
        "Sugerencias de código corrector automáticas",
        "Análisis de contraste dinámico de CSS",
        "Soporte técnico prioritario en 24 horas"
      ],
      cta: "Elegir Plan Pro",
      popular: true,
      color: "border-blue-500 bg-white ring-2 ring-blue-500/20 shadow-blue-100"
    },
    {
      name: "Enterprise",
      description: "Diseñado para corporaciones que exigen control total de calidad de accesibilidad en múltiples dominios.",
      price: billingPeriod === 'monthly' ? 199 : 159,
      features: [
        "Monitoreo programado y recurrente de sitios",
        "Soporte multiformal de WCAG 2.2 (AAA)",
        "API acceso para integraciones en pipelines CI/CD",
        "Workspace colaborativo para equipos ilimitados",
        "Ingreso único seguro (SSO)",
        "Gerente de cuentas técnico exclusivo"
      ],
      cta: "Contactar Ventas",
      popular: false,
      color: "border-slate-900 bg-slate-950 text-white"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Visual Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 text-xs font-bold mb-4 tracking-wide uppercase">
          Planes flexibles
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Precios Transparentes, <span className="text-blue-600 font-black">Sin Sorpresas</span>
        </h2>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
          Comienza de manera gratuita e incrementa funcionalidades a medida que expandes tus herramientas de accesibilidad e inclusión web.
        </p>

        {/* Billing period switcher */}
        <div className="mt-8 inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/60 rounded-xl">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              billingPeriod === 'monthly'
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Facturación Mensual
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
              billingPeriod === 'yearly'
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Facturación Anual
            <span className="bg-emerald-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider scale-95">
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto mb-12">
        {plans.map((plan, index) => (
          <div 
            key={index}
            className={`relative flex flex-col justify-between p-8 rounded-3xl border shadow-lg transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl ${plan.color}`}
          >
            {plan.popular && (
              <span className="absolute top-0 right-1/2 translate-y-[-50%] translate-x-[50%] px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-black rounded-full uppercase tracking-widest shadow-md">
                ★ MÁS POPULAR ★
              </span>
            )}
            
            {/* Top section of Card */}
            <div>
              <h3 className={`text-xl font-bold mb-2 ${plan.name.includes("Enterprise") ? "text-white" : "text-slate-900"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.name.includes("Enterprise") ? "text-slate-400" : "text-slate-500"}`}>
                {plan.description}
              </p>

              {/* Price section */}
              <div className="mb-6 flex items-baseline gap-1">
                <span className={`text-4xl sm:text-5xl font-black ${plan.name.includes("Enterprise") ? "text-white" : "text-slate-900"}`}>
                  ${plan.price}
                </span>
                <span className={`text-sm font-semibold ${plan.name.includes("Enterprise") ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.price === 0 ? "" : billingPeriod === 'monthly' ? "/mes" : "/mes (facturado anual)"}
                </span>
              </div>

              {/* Feature List */}
              <div className="border-t border-slate-100/20 pt-6">
                <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${plan.name.includes("Enterprise") ? "text-slate-400" : "text-slate-800"}`}>
                  Qué incluye este plan:
                </p>
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                      <span className={plan.name.includes("Enterprise") ? "text-slate-300" : "text-slate-600"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Button */}
            <button
              onClick={() => onSelectPlan(plan.name)}
              className={`w-full py-4 px-6 rounded-2xl font-bold transition-all flex items-center justify-center gap-1.5 ${
                plan.popular 
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/10" 
                  : plan.name.includes("Enterprise")
                  ? "bg-white text-slate-950 hover:bg-slate-100 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-800"
              }`}
            >
              {plan.cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Informative Help Alert */}
      <div className="max-w-4xl mx-auto p-6 bg-slate-50 rounded-2xl border border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">¿Eres una ONG, institución educativa o proyecto Open Source?</h4>
            <p className="text-slate-500 text-xs">Ofrecemos descuentos especiales de hasta el 100% en todos nuestros planes Pro de manera automática.</p>
          </div>
        </div>
        <button 
          onClick={() => onSelectPlan("ONG / Edu Request")}
          className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex-shrink-0"
        >
          Solicitar Descuento
        </button>
      </div>

    </div>
  );
};

export default PricingSection;
