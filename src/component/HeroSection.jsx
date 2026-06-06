import Image from 'next/image';
import { IoSearchOutline, IoLocationOutline } from 'react-icons/io5';
import { FiBriefcase } from 'react-icons/fi';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import { LuUsers } from 'react-icons/lu';
import { AiOutlineStar } from 'react-icons/ai';

const HeroSection = () => {
  return (
    <section className="relative w-full bg-[#030303] text-white pt-20 pb-16 px-4 flex flex-col items-center overflow-hidden min-h-screen">
      
      <div className="absolute inset-0 w-full h-full pointer-events-none flex justify-center items-end opacity-80 mix-blend-screen z-10 translate-y-[15%]">
        <Image 
          src="/images/globe.png" 
          alt="Globe background" 
          width={1200}
          height={800}
          className="w-full max-w-7xl h-auto object-contain"
          priority
        />
      </div>

      <div className="relative z-20 w-full max-w-4xl flex flex-col items-center text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#121212] border border-neutral-800 rounded-full text-xs font-medium tracking-wide text-neutral-400 mb-8 shadow-inner">
          <FiBriefcase className="w-3.5 h-3.5 text-[#ff805c]" />
          <span><strong className="text-white">50,000+</strong> NEW JOBS THIS MONTH</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white mb-6 max-w-2xl leading-tight">
          Find Your Dream Job Today
        </h1>

        <p className="text-sm sm:text-base text-neutral-400 max-w-xl mb-10 leading-relaxed">
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </p>

        <div className="w-full max-w-2xl bg-[#121212]/90 backdrop-blur-md border border-neutral-800 rounded-2xl p-2 flex flex-col sm:flex-row items-center gap-2 mb-6 shadow-2xl">
          <div className="w-full flex items-center gap-3 px-3 py-2">
            <IoSearchOutline className="text-neutral-500 text-xl flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Job title, skill or company" 
              className="w-full bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none"
            />
          </div>
          
          <div className="hidden sm:block h-6 w-[1px] bg-neutral-800" />

          <div className="w-full flex items-center gap-3 px-3 py-2">
            <IoLocationOutline className="text-neutral-500 text-xl flex-shrink-0" />
            <input 
              type="text" 
              placeholder="Location or Remote" 
              className="w-full bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none"
            />
          </div>

          <button className="w-full sm:w-12 h-12 sm:h-10 bg-[#5c64ff] hover:bg-[#4b52e6] rounded-xl flex items-center justify-center text-white transition-colors flex-shrink-0">
            <IoSearchOutline className="text-xl" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs mb-32">
          <span className="text-neutral-500">Trending Position</span>
          <button className="px-3 py-1 bg-[#121212] border border-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors">Product Designer</button>
          <button className="px-3 py-1 bg-[#121212] border border-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors">AI Engineering</button>
          <button className="px-3 py-1 bg-[#121212] border border-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors">Dev-ops Engineer</button>
        </div>

        <div className="relative z-20 mb-16 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-medium text-white leading-relaxed">
            Assisting over <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">15,000 job seekers</span> find their dream positions.
          </h2>
        </div>

        <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 relative z-30">
          
          <div className="bg-gradient-to-b from-[#121212] to-[#080808] border border-neutral-800/60 rounded-2xl p-6 flex flex-col items-start text-left shadow-xl backdrop-blur-sm">
            <div className="p-2 bg-neutral-900/50 rounded-xl border border-neutral-800 mb-6 text-neutral-400">
              <FiBriefcase className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">50K</span>
            <span className="text-xs text-neutral-500 font-medium">Active Jobs</span>
          </div>

          <div className="bg-gradient-to-b from-[#121212] to-[#080808] border border-neutral-800/60 rounded-2xl p-6 flex flex-col items-start text-left shadow-xl backdrop-blur-sm">
            <div className="p-2 bg-neutral-900/50 rounded-xl border border-neutral-800 mb-6 text-neutral-400">
              <HiOutlineBuildingOffice2 className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">12K</span>
            <span className="text-xs text-neutral-500 font-medium">Companies</span>
          </div>

          <div className="bg-gradient-to-b from-[#121212] to-[#080808] border border-neutral-800/60 rounded-2xl p-6 flex flex-col items-start text-left shadow-xl backdrop-blur-sm">
            <div className="p-2 bg-neutral-900/50 rounded-xl border border-neutral-800 mb-6 text-neutral-400">
              <LuUsers className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">2M</span>
            <span className="text-xs text-neutral-500 font-medium">Job Seekers</span>
          </div>

          <div className="bg-gradient-to-b from-[#121212] to-[#080808] border border-neutral-800/60 rounded-2xl p-6 flex flex-col items-start text-left shadow-xl backdrop-blur-sm">
            <div className="p-2 bg-neutral-900/50 rounded-xl border border-neutral-800 mb-6 text-neutral-400">
              <AiOutlineStar className="w-5 h-5" />
            </div>
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">97%</span>
            <span className="text-xs text-neutral-500 font-medium">Satisfaction Rate</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;