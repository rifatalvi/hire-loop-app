import React from 'react';
import PostJob from './PostJob';
import { getCompanyLoginUserInfo } from '@/lib/api/companis';

const PostJobsPage = async () => {
    const company = await getCompanyLoginUserInfo();
    return (
        <div>
            <PostJob company={company}></PostJob>
        </div>
    );
};

export default PostJobsPage;