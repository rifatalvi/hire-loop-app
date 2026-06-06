import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { RiPinterestFill } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer className="w-full bg-[#030303] text-neutral-500 py-16 px-6 md:px-12 flex flex-col items-center">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-4 mb-16">
        
        <div className="md:col-span-6 flex flex-col gap-4">
          <Link href="/">
            <img 
              src="/images/logo.png" 
              alt="hireloop logo" 
              className="h-8 w-auto object-contain self-start"
            />
          </Link>
          <p className="max-w-sm text-sm text-neutral-600 leading-relaxed">
            The AI-native career platform. Built for people who take their work seriously.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-[#5c64ff]">Product</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Job discovery</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Worker AI</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Companies</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Salary data</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-[#5c64ff]">Navigations</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Help center</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Career library</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-[#5c64ff]">Resources</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Brand Guideline</Link></li>
            <li><Link href="#" className="hover:text-neutral-300 transition-colors">Newsroom</Link></li>
          </ul>
        </div>

      </div>

      <div className="w-full max-w-7xl pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-600">
        
        <div className="flex items-center gap-3">
          <Link href="#" className="w-8 h-8 rounded-lg bg-neutral-900/50 flex items-center justify-center hover:bg-neutral-900 transition-colors text-neutral-500 hover:text-neutral-300">
            <FaFacebookF className="w-3.5 h-3.5" />
          </Link>
          <Link href="#" className="w-8 h-8 rounded-lg bg-[#3b429f]/20 flex items-center justify-center hover:bg-[#3b429f]/40 transition-colors text-[#5c64ff]">
            <RiPinterestFill className="w-4 h-4" />
          </Link>
          <Link href="#" className="w-8 h-8 rounded-lg bg-neutral-900/50 flex items-center justify-center hover:bg-neutral-900 transition-colors text-neutral-500 hover:text-neutral-300">
            <FaLinkedinIn className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          <span>Copyright 2024 —Programming Hero</span>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-neutral-400 transition-colors">Terms & Policy</Link>
            <span>-</span>
            <Link href="#" className="hover:text-neutral-400 transition-colors">Privacy Guideline</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;