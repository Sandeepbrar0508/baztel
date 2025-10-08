import React from 'react';
import images from '@/images/images';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation'; 
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store/store';
import { logout } from '@/store/actions/authActions';


export const Sidebar = () => {
     const dispatch = useDispatch<AppDispatch>();
        //  const user = useSelector((state: RootState) => state.auth.user);
    const pathname = usePathname(); 
    const router = useRouter();
    const isActive = (path: string) => {
        return router?.pathname && router.pathname.startsWith(path) ? 'active' : '';
    };
     const handleLogout = () => {
            dispatch(logout());
            router.push('/login');
        };

    return (
        <div className='main-sidebar sidebar-dark-primary elevation-4'>
            <Link href="/" className="brand-link text-center MainLogoResponsive">
                <span className="brand-text font-weight-light ">
                    <img src={images.EsimLogo.src} alt='img' height={80}/>
                </span>
            </Link>
            <div className="sidebar" style={{position: "relative"}}>
                <nav className="mt-2">
                    <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                        <li className="nav-item">
                            <Link href="/influencer/dashboard" className={`nav-link ${isActive('/influencer/dashboard')}`}>
                                <img className="nav-icon" src={images.DashboardLeftIcon.src} alt='img' />
                                <p>Dashboard</p>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/influencer/registrations" className={`nav-link ${isActive('/influencer/registrations')}`}>
                                <img className="nav-icon" src={images.ProfileLeftIcon.src} alt='img' />
                                <p>Registration</p>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/influencer/esims" className={`nav-link ${isActive('/influencer/esims')}`}>
                                <img className="nav-icon" src={images.EsimLeftIcon.src} alt='img' />
                                <p>eSIM’s</p>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/influencer/payments" className={`nav-link ${isActive('/influencer/payments')}`}>
                                <img className="nav-icon" src={images.InfluencerPaymentIcon.src} alt='img' />
                                <p>Payment</p>
                            </Link>
                        </li>
                        {/* <li className="nav-item">
                            <Link href="/influencer/dashboard" className={`nav-link ${isActive('/influencer/analytics')}`}>
                                <img className="nav-icon" src={images.ProfileLeftIcon.src} alt='img' />
                                <p>Analytics</p>
                            </Link>
                        </li> */}
                        <li className="nav-item">
                            <Link href="/influencer/profile" className={`nav-link ${isActive('/influencer/profile')}`}>
                                <img className="nav-icon" src={images.ProfileLeftIcon.src} alt='img' />
                                <p>Profile</p>
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/influencer/change-password" className={`nav-link ${isActive('/influencer/change-password')}`}>
                                <img className="nav-icon" src={images.ChangePassword.src} alt='img' />
                                <p>Change Password</p>
                            </Link>
                        </li>
                    </ul>
                </nav>
                <ul className='ps-0' style={{position: "absolute", bottom: "8%", left: "5%"}}>
                <li className="nav-item" style={{listStyle: "none", cursor: "pointer"}}>
                            {/* <Link onClick={handleLogout} href="/influencer/change-password" className={`nav-link ${isActive('/influencer/change-password')}`}> */}
                            <a onClick={handleLogout} className='d-flex align-items-center gap-2'>
                                <img className="nav-icon" src={images.LogoutIcon.src} alt='img' style={{width: "22px", height: "22px"}} />
                                <p className='text-light mb-0'>Logout</p>
                            </a>
                        </li>                    
                </ul>
            </div>
        </div>
    );
};
