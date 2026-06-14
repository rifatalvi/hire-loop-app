import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#0b0c10] flex flex-col items-center justify-center text-white px-4">
      <div className="text-center max-w-md">
        {/* মেইন আইকন/লক ডিজাইন */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800 shadow-xl animate-pulse">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-12 h-12 text-red-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
        </div>

        {/* টেক্সট মেসেজ */}
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">
          Access Denied
        </h1>
        <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
          Oops! You don&apos;t have permission to access this page. Please log in with the correct account or return to the dashboard.
        </p>

        {/* অ্যাকশন বাটনসমূহ */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition duration-200"
          >
            Go Back Home
          </Link>
          <Link
            href="/login"
            className="px-5 py-2.5 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition duration-200 shadow-lg shadow-indigo-600/20"
          >
            Login to Account
          </Link>
        </div>
      </div>
    </div>
  );
}