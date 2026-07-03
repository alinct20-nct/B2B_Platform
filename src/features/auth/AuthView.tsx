import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Building2, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Upload, 
  ArrowRight, 
  Check, 
  Globe, 
  ShieldCheck,
  Phone,
  AlertCircle
} from 'lucide-react';
import { 
  loginSchema, 
  registrationSchema, 
  LoginFormData, 
  RegistrationFormData 
} from '../../shared/utils/validation';
import { useAuthStore } from '../../app/stores/useAuthStore';

export const AuthView: React.FC = () => {
  const { login, userEmail } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [signupStep, setSignupStep] = useState(1);
  const [dragActive, setDragActive] = useState(false);

  // 1. LOGIN FORM
  const { 
    register: registerLogin, 
    handleSubmit: handleLoginSubmit, 
    formState: { errors: loginErrors } 
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: userEmail || 'aliashraf.intercom@gmail.com',
      password: 'password123',
    }
  });

  // 2. SIGNUP FORM
  const { 
    register: registerSignup, 
    handleSubmit: handleSignupSubmit, 
    trigger: triggerSignup, 
    setValue: setSignupValue,
    watch: watchSignup,
    formState: { errors: signupErrors } 
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
    defaultValues: {
      companyName: 'Apex Wholesale Solutions LLC',
      regNumber: 'US-DE-12345678',
      taxId: '98-7654321',
      phone: '+1 (555) 934-2942',
      licenseFileName: 'Apex_Business_License_2026.pdf',
    }
  });

  const licenseFileName = watchSignup('licenseFileName');

  const onLoginSubmit = (data: LoginFormData) => {
    login({
      companyName: 'Apex Wholesale Solutions LLC',
      email: data.email
    });
  };

  const onSignupNext = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (signupStep === 1) {
      // Validate Step 1 fields
      const isStep1Valid = await triggerSignup(['companyName', 'regNumber', 'taxId', 'phone']);
      if (isStep1Valid) {
        setSignupStep(2);
      }
    } else if (signupStep === 2) {
      // Validate Step 2 fields
      const isStep2Valid = await triggerSignup(['licenseFileName']);
      if (isStep2Valid) {
        setSignupStep(3);
      }
    } else if (signupStep === 3) {
      // Final submission
      handleSignupSubmit((data) => {
        login({
          companyName: data.companyName,
          email: 'procurement@' + data.companyName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com'
        });
      })();
    }
  };

  // Drag & drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSignupValue('licenseFileName', e.dataTransfer.files[0].name, { shouldValidate: true });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSignupValue('licenseFileName', e.target.files[0].name, { shouldValidate: true });
    }
  };

  return (
    <div id="auth-screen-layout" className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      
      {/* Left panel (Slate Blue visual branding) */}
      <div id="auth-left-branding" className="lg:w-1/2 bg-[#0a1931] p-12 lg:p-20 flex flex-col justify-between relative overflow-hidden shrink-0">
        
        {/* Abstract background vector designs */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <circle cx="90%" cy="10%" r="300" stroke="white" strokeWidth="2" fill="none" />
            <circle cx="10%" cy="80%" r="200" stroke="white" strokeWidth="2" fill="none" />
            <path d="M 100 200 L 400 600 M 200 100 L 600 500" stroke="white" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Brand logo */}
        <div className="flex items-center gap-3.5 z-10">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Globe className="w-7 h-7 text-white animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wider leading-none">ENTERPRISE</h1>
            <span className="text-xs text-blue-400 font-mono tracking-widest block uppercase mt-0.5">COMMERCE</span>
          </div>
        </div>

        {/* Tagline block */}
        <div className="my-16 lg:my-0 z-10 max-w-lg">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Empowering Global Wholesale Transactions &amp; Strategic Sourcing. Secure. Efficient. Scalable.
          </h2>
          <p className="text-slate-400 text-sm mt-4 leading-relaxed font-medium">
            Join thousands of corporate buyers and wholesale suppliers transacting with automated customs clearance, real-time freight tracking, and pre-cleared Net-30 enterprise lines.
          </p>
        </div>

        {/* Footer legalities */}
        <div className="z-10 text-xs text-slate-500 flex items-center gap-2 font-medium">
          <ShieldCheck className="w-4.5 h-4.5 text-blue-500" />
          <span>Apex SSL Certified B2B Clearing Portal • © 2026</span>
        </div>
      </div>

      {/* Right panel (Authentication / Registration forms) */}
      <div id="auth-right-container" className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl p-8 shadow-xl space-y-6">
          
          {/* Top Pill Tab Switcher */}
          <div className="bg-slate-100 p-1 rounded-xl grid grid-cols-2">
            <button
              id="auth-tab-login"
              onClick={() => { setActiveTab('login'); setSignupStep(1); }}
              className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'login' 
                  ? 'bg-blue-600 text-white shadow' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Log In
            </button>
            <button
              id="auth-tab-signup"
              onClick={() => setActiveTab('signup')}
              className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'signup' 
                  ? 'bg-blue-600 text-white shadow' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* DYNAMIC CARD CONTENT */}
          {activeTab === 'login' ? (
            /* CORPORATE AUTHENTICATION (LOG IN) */
            <form id="auth-login-form" onSubmit={handleLoginSubmit(onLoginSubmit)} className="space-y-5">
              <div className="text-center">
                <h3 className="text-lg font-bold text-slate-900">Corporate Authentication</h3>
                <p className="text-xs text-slate-400 mt-1">Access your registered commercial dashboard credentials.</p>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Corporate Email
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="login-email-input"
                    type="email"
                    {...registerLogin('email')}
                    placeholder="e.g. procurement@acmecorp.com"
                    className={`w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 ${
                      loginErrors.email ? 'border-red-500 focus:ring-red-500/25' : ''
                    }`}
                  />
                </div>
                {loginErrors.email && (
                  <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{loginErrors.email.message}</span>
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Password
                  </label>
                  <button 
                    type="button" 
                    onClick={() => alert('Simulated password reset email dispatched!')}
                    className="text-[11px] text-blue-600 font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    id="login-password-input"
                    type={showPassword ? 'text' : 'password'}
                    {...registerLogin('password')}
                    placeholder="Enter corporate key"
                    className={`w-full pl-10 pr-10 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 ${
                      loginErrors.password ? 'border-red-500 focus:ring-red-500/25' : ''
                    }`}
                  />
                  <button
                    id="login-toggle-password"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {loginErrors.password && (
                  <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{loginErrors.password.message}</span>
                  </p>
                )}
              </div>

              {/* Remember device checkbox */}
              <label className="flex items-center gap-2.5 text-xs text-slate-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 w-4 h-4 cursor-pointer"
                />
                <span>Remember Device for 30 Days</span>
              </label>

              {/* Submit Log In */}
              <button
                id="login-submit-btn"
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/10 cursor-pointer"
              >
                <span>Log In to Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <p className="text-[11px] text-center text-slate-400">
                Don't have an account? <span onClick={() => setActiveTab('signup')} className="text-blue-600 font-bold hover:underline cursor-pointer">Sign Up</span>
              </p>
            </form>
          ) : (
            /* CORPORATE REGISTRATION (SIGN UP) WITH STEPS */
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-bold text-slate-900">Corporate Registration</h3>
                <p className="text-xs text-slate-400 mt-1">Complete commercial verification to authorize credit lines.</p>
              </div>

              {/* Progress Tracker */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                  <span>Step {signupStep} of 3</span>
                  <span>{signupStep === 1 ? 'Legal Identity' : signupStep === 2 ? 'Commercial License' : 'Verification Pending'}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className={`h-1.5 rounded-full transition-all duration-300 ${signupStep >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`} />
                  <div className={`h-1.5 rounded-full transition-all duration-300 ${signupStep >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`} />
                  <div className={`h-1.5 rounded-full transition-all duration-300 ${signupStep >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`} />
                </div>
              </div>

              {signupStep === 1 && (
                /* STEP 1: LEGAL DETAILS */
                <div className="space-y-3.5 pt-2">
                  {/* Legal Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Company Legal Name
                    </label>
                    <input
                      id="signup-company-name"
                      type="text"
                      {...registerSignup('companyName')}
                      placeholder="e.g. Apex Wholesale LLC"
                      className={`w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                        signupErrors.companyName ? 'border-red-500' : ''
                      }`}
                    />
                    {signupErrors.companyName && (
                      <p className="text-[10px] text-red-500 font-semibold">{signupErrors.companyName.message}</p>
                    )}
                  </div>

                  {/* Commercial Reg Number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Commercial Registration Number
                    </label>
                    <input
                      id="signup-reg-number"
                      type="text"
                      {...registerSignup('regNumber')}
                      placeholder="e.g. US-DE-12345678"
                      className={`w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                        signupErrors.regNumber ? 'border-red-500' : ''
                      }`}
                    />
                    {signupErrors.regNumber && (
                      <p className="text-[10px] text-red-500 font-semibold">{signupErrors.regNumber.message}</p>
                    )}
                  </div>

                  {/* Tax ID & Phone row */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Tax ID / EIN
                      </label>
                      <input
                        id="signup-tax-id"
                        type="text"
                        {...registerSignup('taxId')}
                        placeholder="98-7654321"
                        className={`w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                          signupErrors.taxId ? 'border-red-500' : ''
                        }`}
                      />
                      {signupErrors.taxId && (
                        <p className="text-[10px] text-red-500 font-semibold">{signupErrors.taxId.message}</p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Corporate Phone
                      </label>
                      <input
                        id="signup-phone"
                        type="text"
                        {...registerSignup('phone')}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all ${
                          signupErrors.phone ? 'border-red-500' : ''
                        }`}
                      />
                      {signupErrors.phone && (
                        <p className="text-[10px] text-red-500 font-semibold">{signupErrors.phone.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {signupStep === 2 && (
                /* STEP 2: UPLOAD DOCUMENT */
                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Upload Commercial License Document
                    </label>
                    <p className="text-[11px] text-slate-400">Please provide a certified corporate registry or business certificate for compliance auditing.</p>
                  </div>

                  {/* Drag and Drop */}
                  <div 
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl flex flex-col items-center justify-center py-8 px-4 text-center transition-colors relative min-h-[140px] ${
                      dragActive ? 'border-blue-500 bg-blue-50/20' : 'border-slate-300 bg-slate-50/50 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      id="license-file-picker"
                      type="file"
                      accept=".pdf,.png,.jpg"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-slate-400 mb-2 animate-bounce" style={{ animationDuration: '3s' }} />
                    {licenseFileName ? (
                      <div className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <Check className="w-4 h-4 shrink-0 bg-emerald-100 rounded-full p-0.5" />
                        <span className="truncate max-w-[200px]">{licenseFileName}</span>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-slate-700 font-semibold">Drag &amp; drop file or <span className="text-blue-600 underline">Browse</span></p>
                        <p className="text-[10px] text-slate-400 mt-1 font-medium">PDF, PNG, JPG up to 10MB accepted</p>
                      </>
                    )}
                  </div>
                  {signupErrors.licenseFileName && (
                    <p className="text-[10px] text-red-500 font-semibold">{signupErrors.licenseFileName.message}</p>
                  )}
                </div>
              )}

              {signupStep === 3 && (
                /* STEP 3: SUBMITTED VERIFYING */
                <div className="space-y-4 pt-4 text-center">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-md">
                    <Check className="w-8 h-8 font-extrabold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Entity Verification Complete!</h4>
                    <p className="text-xs text-slate-400 leading-normal mt-1.5 max-w-xs mx-auto">
                      All legal license audits have passed. Your corporate profile is ready and pre-cleared for a <strong>$50,000 corporate credit line</strong>.
                    </p>
                  </div>
                </div>
              )}

              {/* Action trigger button */}
              <div className="pt-2 flex gap-2">
                {signupStep > 1 && signupStep < 3 && (
                  <button
                    id="signup-back-btn"
                    type="button"
                    onClick={() => setSignupStep(prev => prev - 1)}
                    className="border border-slate-200 bg-white text-slate-600 font-semibold text-xs px-4 py-2.5 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    Back
                  </button>
                )}
                <button
                  id="signup-next-btn"
                  onClick={onSignupNext}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>{signupStep === 1 ? 'Next Step' : signupStep === 2 ? 'Authorize Registration' : 'Enter Dashboard'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400 pt-1">
                Already registered? <span onClick={() => setActiveTab('login')} className="text-blue-600 font-bold hover:underline cursor-pointer">Log In</span>
              </p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default AuthView;
