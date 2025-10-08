import React from 'react';
import images from '@/images/images';
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store/store';
import { logout } from '@/store/actions/authActions';

export const DashboardHeader: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const user = useSelector((state: RootState) => state.auth.user);
    const [name, setName] = useState('');
    const [dashboard, setDashboard] = useState('');

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    };

    const toggleSidebar = () => {
        
        // if (window.innerWidth <= 991) {
            document.body.classList.toggle('sidebar-open');
        // }
    };

    useEffect(() => {
        if (window.innerWidth <= 991) {
            document.body.classList.add('sidebar-open'); 
        } else {
            document.body.classList.remove('sidebar-open'); 
        }

        const handleResize = () => {
            if (window.innerWidth > 991) {
                document.body.classList.remove('sidebar-open');
            } else {
                document.body.classList.add('sidebar-open');
            }
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        // Only set the name if it's not already set
        if (user && !name) {
            setName(user.first_name || '');
        }
        if(user && user.user_type === 'Partner') {
            setDashboard('/influencer/dashboard');
        }else if(user && user.user_type === 'User') {
            setDashboard('/users/dashboard');
        }
    }, [user, name]);

    return (
        <div>
            <nav className="user-header main-header navbar navbar-expand navbar-white navbar-light d-flex justify-content-between border-0">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link"  role="button" onClick={toggleSidebar}>
                            <i className="fas fa-bars"></i>
                        </a>
                    </li>
                    <li className="nav-item d-none d-sm-inline-block">
                         <Link className="nav-link header-content py-0" href={dashboard}>
                        Hey, {name}</Link>
                    </li>
                </ul>
                <div className="d-flex gap-2 me-2">
                    <div className="profile-img">
                        <img src={images.Avatar.src} alt='img' />
                    </div>
                    <div className="dropdown">
                        <button className="btn bg-none text-dark dropdown-toggle shadow-none ps-0" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                            {name}
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton1">
                            <li><a className="dropdown-item" onClick={handleLogout}>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
};
