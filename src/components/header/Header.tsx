import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from "next/image";
import Link from 'next/link';
import images from '../../images/images';
import { RootState, AppDispatch } from '../../store/store'; // Ensure this path is correct
import Navigation from './Navigation'; // Import the newly created Navigation component

const Header: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <div>
       <Navigation />
    </div>
  );
};

export default Header;
