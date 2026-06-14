'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HiMenu, HiX } from 'react-icons/hi';
import { useSession } from '@/lib/auth-client';
import { authClient } from '@/lib/auth-client';
import { Button } from '@heroui/react';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const users = session?.user;
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handelSignout = async () => {
    await authClient.signOut();
    if(!users) {
      router.push('/auth/signin');
    }
  };

  const navLinks = [
    { label: 'Browse Jobs', href: '/jobs' },
    { label: 'Company', href: '/company' },
    { label: 'Pricing', href: '/pricing' },
  ];
  const authLinks = {
    seeker : '/Dashboard/seeker',
    recruiter : '/Dashboard/recruiter',
    admin : '/Dashboard/admin'
  }
  if(users?.email) {
    navLinks.push({
      label: 'Dashboard',
      href:  authLinks[users?.role || 'seeker']
    })
  }

  return (
    <header className="w-full py-4 px-4 sm:px-6 flex  justify-center relative z-50">
      <nav className="w-full max-w-7xl h-16 px-4 sm:px-6 bg-[#1a1a1a]/80 backdrop-blur-md border border-neutral-800 rounded-2xl flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Image 
              width={120}
              height={32}
              src="/images/logo.png" 
              alt="hireloop logo" 
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-8 text-sm font-medium text-neutral-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-neutral-200 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <span className="h-5 w-[1px] bg-neutral-800" aria-hidden="true" />
          
          {users ? (
            <>
              <p className="text-sm font-medium text-neutral-400">Hi , welcome {users?.name}</p>
              <Button onClick={handelSignout} variant="outline">Sign Out</Button>
            </>
          ) : (
            <>
              <Link 
                href="/auth/signin" 
                className="text-sm font-medium text-[#5c64ff] hover:text-[#4b52e6] transition-colors"
              >
                Sign In
              </Link>
              
              <Link href="/auth/signup">
                <button className="h-10 px-5 text-sm font-medium text-white bg-gradient-to-r from-[#6366f1] to-[#4f46e5] rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all active:scale-98">
                  Get Started
                </button>
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex lg:hidden items-center gap-4">
          <Link href="/auth/signup" className="sm:block hidden">
            <button className="h-9 px-4 text-xs font-medium text-white bg-gradient-to-r from-[#6366f1] to-[#4f46e5] rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.15)]">
              Get Started
            </button>
          </Link>
          
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-neutral-400 hover:text-white text-2xl focus:outline-none p-1"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

      </nav>

      {/* MOBILE DROP-DOWN MENU */}
      {isOpen && (
        <div className="absolute top-24 left-4 right-4 bg-[#1a1a1a] border border-neutral-800 rounded-2xl p-6 flex flex-col gap-6 lg:hidden shadow-2xl animate-in fade-in slide-in-from-top-5 duration-200">
          <ul className="flex flex-col gap-4 text-base font-medium text-neutral-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="hover:text-neutral-200 block py-1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="h-[1px] w-full bg-neutral-800" />
          
          <div className="flex flex-col gap-4">
            <Link 
              href="/auth/signin" 
              onClick={() => setIsOpen(false)}
              className="text-center text-sm font-medium text-[#5c64ff] py-2 hover:text-[#4b52e6]"
            >
              Sign In
            </Link>
            <Link href="/auth/signup" onClick={() => setIsOpen(false)} className="sm:hidden block">
              <button className="w-full h-11 text-sm font-medium text-white bg-gradient-to-r from-[#6366f1] to-[#4f46e5] rounded-xl">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;