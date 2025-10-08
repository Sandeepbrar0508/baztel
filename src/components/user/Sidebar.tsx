import React, { useEffect } from 'react';
import images from '@/images/images';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";

import { logout } from '@/store/actions/authActions';

const Sidebar = () => {
         const dispatch = useDispatch<AppDispatch>();
    
    const router = useRouter();
    const pathname = usePathname();

    // Destructure selectors
    const { haveEsim, esimStatus, token, user } = useSelector((state: RootState) => state.auth);

    // Helper function to check if the current pathname is active
    const isActive = (path: string) => router.pathname.startsWith(path);

    const handleLogout = () => {
                dispatch(logout());
                router.push('/login');
            };

    // Define sidebar items
    const sidebarItems = [
        { 
            href: '/users/dashboard', 
            icon: images.EsimLeftIcon.src, 
            label: "eSIM’S", 
            condition: true,
            isActive: isActive('/users/dashboard')

        },
        {
            href: '/users/barcode', 
            icon: images.NewEsimLeftIcon.src, 
            label: "Active eSIM", 
            condition: haveEsim && (esimStatus === 'GOT_RESOURCE' || esimStatus === 'IN_USE'), 
            isActive: isActive('/users/barcode')
        },
        {
            href: '/users/topup-esim', 
            icon: images.TopEsimLeftIcon.src, 
            label: "Top Up eSIM", 
            condition: haveEsim && (esimStatus === 'GOT_RESOURCE' || esimStatus === 'IN_USE'),
            isActive: isActive('/users/topup-esim') || (haveEsim && isActive('/users/billing-detail')),
        },
        {
            href: '/users/add-new-sim',
            icon: images.NewEsimLeftIcon.src,
            label: "Add New eSIM",
            condition: !haveEsim || !(esimStatus === 'GOT_RESOURCE' || esimStatus === 'IN_USE'),
            isActive: isActive('/users/add-new-sim') || isActive('/users/add-sim-detail') 
            || (!haveEsim ? isActive('/users/billing-detail') : false) || (!haveEsim ? isActive('/users/barcode') : false)
        },
        { 
            href: '/users/payments', 
            icon: images.PaymentLeftIcon.src, 
            label: "Payment", 
            condition: true, 
            isActive: isActive('/users/payments')
        },
        { 
            href: '/users/profile', 
            icon: images.ProfileLeftIcon.src, 
            label: "Profile", 
            condition: true, 
            isActive: isActive('/users/profile') 
        },
        { 
            href: '/users/change-password', 
            icon: images.ChangePassword.src, 
            label: "Change Password", 
            condition: true,
            isActive: isActive('/users/change-password') 
        },
       
    ];

    useEffect(() => {
    }, [router.pathname]);

    return (
        <div className='main-sidebar sidebar-dark-primary elevation-4'>
            <Link href="/" className="brand-link text-center MainLogoResponsive">
                <span className="brand-text font-weight-light">
                   <img src={images.EsimLogo.src} alt='img' height={100}/>
                </span>
            </Link>

            <div className="sidebar" style={{position: "relative"}}>
                <nav className="mt-2">
                    <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                        {sidebarItems.map(
                            ({ href, icon, label, condition, isActive }, index) =>
                                condition && (
                                    <li key={index} className={`nav-item ${isActive ? 'active' : ''}`}>
                                        <Link href={href} className={`nav-link ${isActive ? 'active' : ''}`}>
                                           <img className="nav-icon" src={icon} alt='img' />
                                            <p>{label}</p>
                                        </Link>
                                    </li>
                                )
                        )}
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

export default Sidebar;
