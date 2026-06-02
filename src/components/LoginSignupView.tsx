import React, { useState } from 'react';
import { Eye, EyeOff, Layout, Mail, Lock, User, Phone, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginSignupViewProps {
  setView: (view: string) => void;
  setCurrentUser: (user: { name: string; email: string; phone?: string } | null) => void;
}

export default function LoginSignupView({ setView, setCurrentUser }: LoginSignupViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  // Signup fields
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  
  // Messages / feedback state
  const [errorMSG, setErrorMSG] = useState('');
  const [successMSG, setSuccessMSG] = useState('');

  // 1. Submit Login Handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMSG('');
    setSuccessMSG('');

    if (!loginEmail || !loginPassword) {
      setErrorMSG('Please fill in both email and password fields.');
      return;
    }

    // Check predefined / stored users
    const storedUsersJson = localStorage.getItem('lenskraft_registered_users');
    let registeredUsers = storedUsersJson ? JSON.parse(storedUsersJson) : [];
    
    // Add default developer account if empty
    if (registeredUsers.length === 0) {
      registeredUsers = [
        {
          name: 'Arjun Sharma',
          email: 'arjun@lenskraft.in',
          password: 'password',
          phone: '+91 821 034 2257'
        }
      ];
      localStorage.setItem('lenskraft_registered_users', JSON.stringify(registeredUsers));
    }

    const matchedUser = registeredUsers.find(
      (u: any) => u.email.toLowerCase() === loginEmail.toLowerCase().trim()
    );

    if (!matchedUser) {
      setErrorMSG('No account is registered under this email. Go to Sign Up to create one!');
      return;
    }

    if (matchedUser.password !== loginPassword) {
      setErrorMSG('Incorrect password. Please try again (Default: password).');
      return;
    }

    // Success login
    const userSession = {
      name: matchedUser.name,
      email: matchedUser.email,
      phone: matchedUser.phone || '+91 821 034 2257'
    };

    localStorage.setItem('lenskraft_active_user', JSON.stringify(userSession));
    setCurrentUser(userSession);
    
    setSuccessMSG(`Welcome back, ${matchedUser.name}! Loading store...`);
    setTimeout(() => {
      setView('home');
    }, 1200);
  };

  // 2. Submit Signup Handler
  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMSG('');
    setSuccessMSG('');

    if (!signupName || !signupEmail || !signupPassword || !signupPhone) {
      setErrorMSG('Please fill out all mandatory fields.');
      return;
    }

    if (signupPassword.length < 5) {
      setErrorMSG('Password must consist of at least 5 characters for luxury safety.');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMSG('Passwords do not match. Please verify.');
      return;
    }

    const storedUsersJson = localStorage.getItem('lenskraft_registered_users');
    const registeredUsers = storedUsersJson ? JSON.parse(storedUsersJson) : [
      {
        name: 'Arjun Sharma',
        email: 'arjun@lenskraft.in',
        password: 'password',
        phone: '+91 821 034 2257'
      }
    ];

    const emailExists = registeredUsers.some(
      (u: any) => u.email.toLowerCase() === signupEmail.toLowerCase().trim()
    );

    if (emailExists) {
      setErrorMSG('An account is already linked with this email address. Try to Log In.');
      return;
    }

    // Create and save new user
    const newUser = {
      name: signupName,
      email: signupEmail.toLowerCase().trim(),
      password: signupPassword,
      phone: signupPhone
    };

    registeredUsers.push(newUser);
    localStorage.setItem('lenskraft_registered_users', JSON.stringify(registeredUsers));

    // Automatically set as active logged-in user
    const userSession = {
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone
    };

    localStorage.setItem('lenskraft_active_user', JSON.stringify(userSession));
    setCurrentUser(userSession);

    setSuccessMSG(`Congratulations, ${newUser.name}! Your premium account is initialized.`);
    setTimeout(() => {
      setView('home');
    }, 1200);
  };

  // Helper to quickly autofill demo credentials
  const handleAutofillDemo = () => {
    setErrorMSG('');
    setLoginEmail('arjun@lenskraft.in');
    setLoginPassword('password');
  };

  return (
    <div className="min-h-screen bg-neutral-50/50 py-16 px-4 flex flex-col justify-center items-center">
      
      {/* Container wrapper Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl border border-neutral-100 shadow-xl overflow-hidden"
      >
        
        {/* Aesthetic design banner */}
        <div className="bg-[#112A46] p-8 text-center text-white relative overflow-hidden">
          {/* Decorative glowing background accent */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/20 rounded-full filter blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-400/10 rounded-full filter blur-xl" />
          
          <div className="relative z-10 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.25em] text-emerald-400 font-bold uppercase">Lenskraft Member Portal</span>
            <h2 className="text-3xl font-extrabold font-sans tracking-tight">Access Your Fitting Suite</h2>
            <p className="text-xs text-neutral-300">Save prescription values, face scans, & dynamic try-on snaps</p>
          </div>
        </div>

        {/* Tab triggers */}
        <div className="flex border-b border-neutral-100 bg-neutral-50/80 p-1">
          <button
            id="tab_login_trigger"
            onClick={() => {
              setActiveTab('login');
              setErrorMSG('');
              setSuccessMSG('');
            }}
            className={`flex-1 py-3 text-center text-xs font-bold font-sans tracking-wider uppercase rounded-xl transition-all ${
              activeTab === 'login' 
                ? 'bg-white text-[#112A46] shadow-xs' 
                : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Sign In / Log In
          </button>
          
          <button
            id="tab_signup_trigger"
            onClick={() => {
              setActiveTab('signup');
              setErrorMSG('');
              setSuccessMSG('');
            }}
            className={`flex-1 py-3 text-center text-xs font-bold font-sans tracking-wider uppercase rounded-xl transition-all ${
              activeTab === 'signup' 
                ? 'bg-white text-[#112A46] shadow-xs' 
                : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body spacing */}
        <div className="p-8 space-y-6">
          
          {/* Alert notifications */}
          {errorMSG && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs font-semibold leading-relaxed">
              ⚠️ {errorMSG}
            </div>
          )}

          {successMSG && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMSG}</span>
            </div>
          )}

          {/* TAB 1: LOGIN FORM */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="login_email_input"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3.5 pl-11 pr-4 text-xs font-medium focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">Password</label>
                  <button 
                    type="button" 
                    onClick={() => alert("Demo credentials: password.")}
                    className="text-[10px] text-emerald-600 hover:underline font-bold"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="login_pw_input"
                    type={showLoginPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3.5 pl-11 pr-11 text-xs font-medium focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 focus:outline-none"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                id="btn_login_submit"
                type="submit"
                className="w-full py-4 bg-[#112A46] hover:bg-emerald-600 text-white hover:text-[#112A46] font-extrabold text-xs tracking-wider uppercase rounded-xl transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
              >
                <span>Accredit Credentials</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quick demo autofill */}
              <div className="pt-4 border-t border-dashed border-neutral-100">
                <button
                  type="button"
                  id="btn_autofill_demo"
                  onClick={handleAutofillDemo}
                  className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-lg border border-emerald-200 transition-colors"
                >
                  ⚡ One-Click Autofill Demo Account
                </button>
                <p className="text-[9px] text-neutral-400 text-center mt-1.5 font-mono">
                  Sign in instantly via test user "arjun@lenskraft.in" (password: password)
                </p>
              </div>
            </form>
          )}

          {/* TAB 2: SIGNUP FORM */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block font-sans">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="signup_name_input"
                    type="text"
                    placeholder="Enter your name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3 px-10 text-[11px] font-medium focus:outline-none focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block font-sans">Email Address *</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="signup_email_input"
                    type="email"
                    placeholder="you@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3 px-10 text-[11px] font-medium focus:outline-none focus:border-emerald-600 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block font-sans">Mobile Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="signup_phone_input"
                    type="tel"
                    placeholder="e.g. +91 82103 42257"
                    value={signupPhone}
                    onChange={(e) => setSignupPhone(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3 px-10 text-[11px] font-medium focus:outline-none focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">Password *</label>
                  <input
                    id="signup_pw_input"
                    type="password"
                    placeholder="Password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3 px-3.5 text-[11px] font-medium focus:outline-none focus:border-emerald-600 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">Confirm *</label>
                  <input
                    id="signup_confirm_pw_input"
                    type="password"
                    placeholder="Re-type"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 rounded-xl py-3 px-3.5 text-[11px] font-medium focus:outline-none focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="btn_signup_submit"
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-[#112A46] text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow"
                >
                  Establish Member Account
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Support helper */}
        <div className="bg-neutral-50 p-6 text-center border-t border-neutral-150">
          <p className="text-[11px] text-neutral-500">
            Having trouble logging in or resetting password?
          </p>
          <p className="text-[11px] text-neutral-500 font-medium mt-1">
            📱 Support Helpline: <a href="tel:+918210342257" className="text-emerald-700 font-bold hover:underline">+91 821 034 2257</a>
          </p>
        </div>

      </motion.div>

    </div>
  );
}
