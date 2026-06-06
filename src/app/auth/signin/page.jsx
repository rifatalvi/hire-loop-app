'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from "@/lib/auth-client";
import { HiOutlineMail, HiOutlineLockClosed, HiArrowLeft, HiOutlineExclamationCircle, HiOutlineCheckCircle } from 'react-icons/hi';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { FcGoogle } from 'react-icons/fc';

const SignInPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    await authClient.signIn.email({
      email: formData.email,
      password: formData.password,
      callbackURL: "/dashboard",
    }, {
      onRequest: () => setLoading(true),
      onSuccess: () => {
        setLoading(false);
        setSuccess("Signed in successfully! Redirecting...");
        setTimeout(() => {
          router.push('/Dashboard/recruiter/job');
        }, 1500);
      },
      onError: (ctx) => {
        setLoading(false);
        setError(ctx.error.message || "Invalid email or password.");
      }
    });
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setSuccess('');
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#030303] flex items-center justify-center p-4 relative overflow-hidden">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#5c64ff]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10 w-full max-w-md bg-[#121212]/80 backdrop-blur-xl border border-neutral-800 rounded-3xl p-8 shadow-2xl">
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-300 transition-colors mb-8"
        >
          <HiArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-neutral-400">
            Sign in to your HireLoop account to continue.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 animate-in fade-in slide-in-from-top-2 duration-300">
            <HiOutlineExclamationCircle className="text-xl flex-shrink-0" />
            <p className="text-xs font-medium leading-relaxed">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 animate-in fade-in slide-in-from-top-2 duration-300">
            <HiOutlineCheckCircle className="text-xl flex-shrink-0" />
            <p className="text-xs font-medium leading-relaxed">{success}</p>
          </div>
        )}

        <form onSubmit={handleSignIn} className="flex flex-col gap-5">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-neutral-300 ml-1">Email Address</label>
            <div className="relative flex items-center">
              <HiOutlineMail className="absolute left-4 text-neutral-500 text-lg" />
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full h-12 bg-[#1a1a1a] border border-neutral-800 rounded-xl pl-11 pr-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#5c64ff] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-medium text-neutral-300">Password</label>
              <Link 
                href="/forgot-password" 
                className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative flex items-center">
              <HiOutlineLockClosed className="absolute left-4 text-neutral-500 text-lg" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="w-full h-12 bg-[#1a1a1a] border border-neutral-800 rounded-xl pl-11 pr-11 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#5c64ff] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                {showPassword ? <AiOutlineEyeInvisible className="text-lg" /> : <AiOutlineEye className="text-lg" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 mt-2 bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white text-sm font-medium rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="relative flex items-center py-6">
          <div className="flex-grow border-t border-neutral-800"></div>
          <span className="flex-shrink-0 px-4 text-xs text-neutral-500 font-medium uppercase tracking-wider">Or continue with</span>
          <div className="flex-grow border-t border-neutral-800"></div>
        </div>

        <button 
          onClick={handleGoogleSignIn}
          className="w-full h-12 flex items-center justify-center gap-3 bg-[#1a1a1a] hover:bg-[#222222] border border-neutral-800 rounded-xl text-sm font-medium text-neutral-300 transition-colors"
        >
          <FcGoogle className="text-xl" />
          Google
        </button>

        <div className="mt-8 text-center text-sm text-neutral-400">
          Don&apos;t have an account?{' '}
          <Link 
            href="/sign-up" 
            className="text-[#5c64ff] font-medium hover:underline underline-offset-4 transition-all"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </div>
  );
};

export default SignInPage;