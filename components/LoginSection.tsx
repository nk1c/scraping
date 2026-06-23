import React, { useState } from 'react';

interface LoginSectionProps {
  onLoginSuccess: (email: string) => void;
  onCancel: () => void;
}

const LoginSection: React.FC<LoginSectionProps> = ({ onLoginSuccess, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Dynamic validations
    if (!email) {
      setErrorMsg("El correo electrónico es requerido.");
      return;
    }
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setErrorMsg("Por favor, introduce un correo electrónico válido.");
      return;
    }
    if (!password) {
      setErrorMsg("La contraseña es requerida.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (activeTab === 'register' && !name) {
      setErrorMsg("El nombre completo es requerido.");
      return;
    }
    if (activeTab === 'register' && !agreeTerms) {
      setErrorMsg("Debes aceptar los términos y condiciones de servicio.");
      return;
    }

    setIsSubmitting(true);

    // Simulate login server post
    setTimeout(() => {
      setIsSubmitting(false);
      if (activeTab === 'login') {
        setSuccessMsg("¡Sesión iniciada correctamente! Redirigiéndote al panel...");
        setTimeout(() => {
          onLoginSuccess(email);
        }, 1500);
      } else {
        setSuccessMsg("¡Tu cuenta se ha creado exitosamente! Redirigiéndote...");
        setTimeout(() => {
          onLoginSuccess(email);
        }, 1500);
      }
    }, 1200);
  };

  const handleOAuth = (provider: string) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg(`Conexión exitosa con ${provider}. Redirigiéndote...`);
      setTimeout(() => {
        onLoginSuccess(`demo.${provider.toLowerCase()}@accessaudit.pro`);
      }, 1500);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      {/* Login Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden transition-all">
        
        {/* Tab Swappers */}
        <div className="flex border-b border-slate-100 bg-slate-50">
          <button
            onClick={() => {
              setActiveTab('login');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 py-4.5 font-bold text-sm tracking-tight transition-all text-center border-b-2 ${
              activeTab === 'login'
                ? "border-blue-600 text-blue-600 bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 py-4.5 font-bold text-sm tracking-tight transition-all text-center border-b-2 ${
              activeTab === 'register'
                ? "border-blue-600 text-blue-600 bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            Crear Cuenta
          </button>
        </div>

        {/* Content body */}
        <div className="p-8">
          
          <div className="text-center mb-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              {activeTab === 'login' ? "Ingresa a tu cuenta" : "Únete como desarrollador"}
            </h3>
            <p className="text-slate-400 text-xs mt-1">
              {activeTab === 'login' 
                ? "Obtén acceso a tus reportes y descargas ilimitadas" 
                : "Comienza a auditar sitios web con soporte prioritario de IA"
              }
            </p>
          </div>

          {/* Social Sign In Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => handleOAuth("Google")}
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 py-3 px-4 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
            >
              {/* Google Sign In icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5.04c1.65 0 3.12.57 4.29 1.69l3.12-3.12C17.47 1.83 14.93 1 12 1 7.35 1 3.42 3.68 1.48 7.58l3.75 2.91C6.1 7.4 8.84 5.04 12 5.04z" />
                <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.28 1.46-1.11 2.69-2.35 3.51l3.65 2.83c2.13-1.97 3.73-4.86 3.73-8.49z" />
                <path fill="#FBBC05" d="M5.23 14.65c-.25-.75-.39-1.55-.39-2.38s.14-1.63.39-2.38L1.48 7.58C.54 9.47 0 11.62 0 13.9s.54 4.43 1.48 6.32l3.75-2.91c-.25-.75-.39-1.55-.39-2.38z" />
                <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.65-2.83c-1.12.75-2.54 1.21-4.31 1.21-3.16 0-5.9-2.36-6.77-5.45L1.48 16.94C3.42 20.32 7.35 23 12 23z" />
              </svg>
              Google
            </button>
            <button
              onClick={() => handleOAuth("GitHub")}
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 py-3 px-4 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
            >
              {/* GitHub Sign In icon */}
              <svg className="w-4 h-4 fill-slate-800" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              GitHub
            </button>
          </div>

          <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-slate-150"></div>
            <span className="flex-shrink mx-3 text-slate-400 text-[10px] font-black uppercase tracking-wider">o continuar con</span>
            <div className="flex-grow border-t border-slate-150"></div>
          </div>

          {/* Form wrapper */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name for register */}
            {activeTab === 'register' && (
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase tracking-wide">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  placeholder="Tu nombre aquí"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-800 text-sm font-medium py-3 px-4 rounded-xl outline-none transition-all"
                />
              </div>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase tracking-wide">
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="ej. desarrollador@tuempresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
                className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-800 text-sm font-medium py-3 px-4 rounded-xl outline-none transition-all"
              />
            </div>

            {/* Password Wrapper with Eye option */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wide">
                  Contraseña
                </label>
                {activeTab === 'login' && (
                  <a href="#" className="text-blue-600 hover:text-blue-700 text-xs font-bold transition-all">
                    ¿Olvidaste tu contraseña?
                  </a>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-800 text-sm font-medium py-3 pl-4 pr-11 rounded-xl outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  tabIndex={-1}
                  className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 hover:text-slate-600 outline-none select-none"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Checkbox for Register */}
            {activeTab === 'register' && (
              <div className="flex items-start gap-2.5">
                <input
                  id="agree"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  disabled={isSubmitting}
                  className="mt-1 accent-blue-600 rounded cursor-pointer"
                />
                <label htmlFor="agree" className="text-slate-500 text-xs leading-relaxed select-none">
                  Acepto los <a href="#" className="text-blue-600 font-bold hover:underline">Términos de Servicio</a> y la <a href="#" className="text-blue-600 font-bold hover:underline">Política de Privacidad</a> de AccessAudit Pro.
                </label>
              </div>
            )}

            {/* Error messaging inside Card */}
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-150 rounded-xl text-xs font-bold leading-relaxed flex items-start gap-2 animate-bounce">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success message */}
            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-150 rounded-xl text-xs font-bold leading-normal flex items-start gap-2">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4" />
                </svg>
                <span>{successMsg}</span>
              </div>
            )}

            {/* Main Submit action Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm select-none disabled:bg-blue-300"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Procesando...
                </>
              ) : (
                <>
                  {activeTab === 'login' ? "Ingresar ahora" : "Crear mi cuenta gratis"}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

          </form>

        </div>

        {/* Footer cancel link */}
        <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-center">
          <button 
            type="button"
            onClick={onCancel}
            className="text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors"
          >
            Cancelar y volver al inicio
          </button>
        </div>

      </div>
    </div>
  );
};

export default LoginSection;
