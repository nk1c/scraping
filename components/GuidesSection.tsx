import React, { useState } from 'react';

interface GuideItem {
  id: string;
  category: 'images' | 'contrast' | 'forms' | 'keyboard' | 'structure';
  title: string;
  criterion: string;
  description: string;
  badExample: string;
  goodExample: string;
  badPreview: React.ReactNode;
  goodPreview: React.ReactNode;
  explanation: string;
}

const GuidesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>("contrast-1");

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'contrast', label: 'Contraste & Color' },
    { id: 'images', label: 'Imágenes & Multimedia' },
    { id: 'forms', label: 'Formularios' },
    { id: 'keyboard', label: 'Teclado & Foco' },
    { id: 'structure', label: 'Estructura HTML' },
  ];

  const guides: GuideItem[] = [
    {
      id: "contrast-1",
      category: "contrast",
      title: "Contraste Suficiente",
      criterion: "WCAG Criterio 1.4.3 (Nivel AA)",
      description: "El texto normal debe tener un contraste de al menos 4.5:1 con el fondo para asegurar que personas con visión reducida o daltonismo puedan leerlo sin esfuerzo.",
      badExample: `<button style="background-color: #3b82f6; color: #93c5fd;">\n  Guardar cambios\n</button>`,
      goodExample: `<button style="background-color: #2563eb; color: #ffffff;">\n  Guardar cambios\n</button>`,
      badPreview: (
        <button className="bg-blue-500 text-blue-200 px-4 py-2 rounded-lg font-medium text-sm border border-blue-400 cursor-not-allowed">
          Guardar cambios
        </button>
      ),
      goodPreview: (
        <button className="bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md hover:bg-blue-800 transition-all">
          Guardar cambios
        </button>
      ),
      explanation: "El ejemplo incorrecto usa texto azul claro sobre fondo azul, lo que rinde un contraste aproximado de 2.1:1. El ejemplo accesible usa blanco sobre azul rey, logrando un contraste superior a 4.5:1."
    },
    {
      id: "images-1",
      category: "images",
      title: "Texto Alternativo en Imágenes",
      criterion: "WCAG Criterio 1.1.1 (Nivel A)",
      description: "Todas las imágenes informativas deben incluir un atributo 'alt' descriptivo para que los lectores de pantalla puedan traducir correctamente la información visual.",
      badExample: `<img src="logo.png" />\n<!-- O peor aún: -->\n<img src="logo.png" alt="imagen" />`,
      goodExample: `<img src="logo.png" alt="AccessAudit Pro - Logotipo oficial" />\n<!-- Si es decorosa o de relleno: -->\n<img src="divider.png" alt="" />`,
      badPreview: (
        <div className="flex flex-col items-center p-3 bg-red-50 text-red-700 rounded-lg text-xs font-semibold border border-red-100 gap-1">
          <svg className="w-8 h-8 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Sin descripción o "imagen.png" en lector de pantalla
        </div>
      ),
      goodPreview: (
        <div className="flex flex-col items-center p-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-100 gap-1 text-center">
          <svg className="w-8 h-8 opacity-60 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Lector anuncia: "AccessAudit Pro - Logotipo oficial"
        </div>
      ),
      explanation: "Si el alt no existe, los lectores leen el nombre del archivo (ej. 'img_v3_draft.jpg'). Si la imagen es puramente decorativa, un alt vacío (alt='') indica al lector que puede ignorarla de manera segura."
    },
    {
      id: "forms-1",
      category: "forms",
      title: "Etiquetas en Formularios",
      criterion: "WCAG Criterio 1.3.1 / 3.3.2 (Nivel A)",
      description: "Cada control de formulario debe tener una etiqueta visible o descriptiva directamente asociada en el marcado mediante el atributo 'htmlFor' o envolviendo el input.",
      badExample: `<span className="font-bold">Tu Correo:</span>\n<input type="email" placeholder="correo@ejemplo.com" />`,
      goodExample: `<label htmlFor="email" className="font-bold">Tu Correo:</label>\n<input id="email" type="email" placeholder="correo@ejemplo.com" />`,
      badPreview: (
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 mb-1">Correo (Etiqueta huérfana):</span>
          <input type="text" placeholder="ej. juan@web.com" className="border border-slate-300 p-2 rounded-lg text-xs outline-none" />
        </div>
      ),
      goodPreview: (
        <div className="flex flex-col">
          <label htmlFor="email-preview" className="text-xs text-slate-850 font-bold mb-1 hover:text-blue-600 transition-colors pointer-events-auto">
            Correo (Asociación id/htmlFor):
          </label>
          <input id="email-preview" type="text" placeholder="ej. juan@web.com" className="border border-blue-500 ring-2 ring-blue-500/15 p-2 rounded-lg text-xs outline-none" />
        </div>
      ),
      explanation: "Al usar <label htmlFor='id'>, cuando el usuario hace clic sobre la etiqueta de texto, el foco del navegador se mueve automáticamente al input. Esto mejora enormemente la experiencia para personas con dificultades motrices."
    },
    {
      id: "keyboard-1",
      category: "keyboard",
      title: "Indicador de Foco Visible",
      criterion: "WCAG Criterio 2.4.7 (Nivel AA)",
      description: "Cualquier componente operable mediante teclado debe tener un indicador de foco visible (foco ring). Nunca se debe eliminar el contorno predeterminado del navegador con 'outline: none' sin agregar una alternativa legible.",
      badExample: `button:focus { outline: none; } /* ¡Evitar esto! */`,
      goodExample: `button:focus-visible {\n  outline: 3px solid #3b82f6;\n  outline-offset: 2px;\n}`,
      badPreview: (
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium text-sm outline-none cursor-not-allowed">
          Botón sin anillo de foco (Invisible)
        </button>
      ),
      goodPreview: (
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium text-sm ring-4 ring-offset-2 ring-blue-500 animate-pulse">
          Botón con anillo visible (Foco)
        </button>
      ),
      explanation: "Muchas personas navegan la web utilizando únicamente la tecla TAB debido a discapacidades motoras o visuales. Quitar el foco de teclado les impide saber en qué sección o enlace activo están ubicados."
    }
  ];

  const filteredGuides = guides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          guide.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          guide.criterion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || guide.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Intro section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold mb-3 uppercase tracking-wider">
          💡 Centro de Aprendizaje
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          Guías de Accesibilidad <span className="text-indigo-600 font-black">WCAG 2.1</span>
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Aprende con código en vivo y ejemplos interactivos cómo convertir elementos web comunes en interfaces totalmente accesibles e inclusivas.
        </p>
      </div>

      {/* Interactive Controls Bar: Search & Category tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-md mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <svg className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Buscar criterio o tema... (ej. alt)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800"
          />
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/15"
                  : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-850 hover:bg-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guides Grid/List */}
      {filteredGuides.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center p-4 mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No se encontraron guías</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">Prueba buscando con palabras clave simplificadas como "alt", "foco", "contraste" o cambia la categoría activa.</p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredGuides.map((guide) => {
            const isExpanded = expandedId === guide.id;
            return (
              <div 
                key={guide.id}
                className={`bg-white border rounded-3xl overflow-hidden transition-all duration-300 shadow-sm ${
                  isExpanded ? "border-indigo-400 ring-4 ring-indigo-500/5" : "border-slate-200 hover:border-slate-350"
                }`}
              >
                {/* Header (Accordion Toggle) */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : guide.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex-grow">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide mr-2 bg-indigo-50 px-2 py-0.5 rounded-full">
                      {guide.criterion}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-1.5 flex items-center gap-2">
                      {guide.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-6 pb-6 border-t border-slate-100 pt-6 bg-slate-50/20">
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                      {guide.description}
                    </p>

                    {/* Interactive Bad vs Good comparison */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      
                      {/* BAD COLUMN */}
                      <div className="bg-white border border-red-200 rounded-2xl overflow-hidden p-5 shadow-sm">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-red-650 uppercase mb-3">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                          🔴 Incorrecto (No Accesible)
                        </div>
                        <div className="h-28 bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-center justify-center mb-4">
                          {guide.badPreview}
                        </div>
                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Código Incorrecto:</h4>
                        <pre className="bg-slate-900 text-rose-300 p-4 rounded-xl text-xs font-mono overflow-x-auto select-all max-h-36">
                          <code>{guide.badExample}</code>
                        </pre>
                      </div>

                      {/* GOOD COLUMN */}
                      <div className="bg-white border border-emerald-250 rounded-2xl overflow-hidden p-5 shadow-sm">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-650 uppercase mb-3">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          🟢 Accesible (Recomendado)
                        </div>
                        <div className="h-28 bg-slate-50 border border-slate-150 rounded-xl p-3 flex items-center justify-center mb-4">
                          {guide.goodPreview}
                        </div>
                        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">Código Accesible:</h4>
                        <pre className="bg-slate-900 text-emerald-300 p-4 rounded-xl text-xs font-mono overflow-x-auto select-all max-h-36">
                          <code>{guide.goodExample}</code>
                        </pre>
                      </div>

                    </div>

                    {/* Analysis/Explanation details */}
                    <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 17h.01" />
                        </svg>
                      </div>
                      <div>
                        <h5 className="font-bold text-indigo-900 text-sm">¿Por qué esto marca una diferencia?</h5>
                        <p className="text-indigo-800 text-xs mt-1 leading-relaxed">
                          {guide.explanation}
                        </p>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GuidesSection;
