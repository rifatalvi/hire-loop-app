import React from 'react';
import PostJob from './PostJob';
import { getCompanyLoginUserInfo } from '@/lib/api/companis';
import Link from 'next/link';

const PostJobsPage = async () => {
    const company = await getCompanyLoginUserInfo();
    if (!company?._id) {
        return (
            <div className="min-h-screen bg-[#0d0d0e] text-white flex items-center justify-center p-6">
                <div className="text-center space-y-4">
                    <h2 className="text-xl font-semibold">No Company Profile Found</h2>
                    <p className="text-zinc-400 text-sm">You need to register a company before posting jobs.</p>
                    <Link href="/Dashboard/recruiter/company" className="inline-block px-4 py-2 bg-white text-black rounded-lg font-medium text-sm">
                        Register Company
                    </Link>
                </div>
            </div>
        );
    }
    return (
        <div>
            <PostJob company={company}></PostJob>
        </div>
    );
};

export default PostJobsPage;