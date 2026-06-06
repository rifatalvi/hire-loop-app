import { SideBarManue } from '@/component/SideBarManue';


const dashboardLayout = ({children}) => {
    return (
        <div className='flex min-h-screen'>
            <SideBarManue></SideBarManue>
            <div className='flex-1'>
                {children}
            </div>
        </div>
    );
};

export default dashboardLayout;