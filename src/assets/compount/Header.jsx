import React, { useState } from 'react';
import { CiMenuBurger } from 'react-icons/ci';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className='fixed top-0 left-0 w-full h-[60px] z-10 bg-gradient-to-bl from-rose-900 to-blue-950'>
      <div className='flex justify-between items-center px-4 md:px-[40px] h-full text-white text-xl'>

        {/* Logo */}
        <h1><i className='bg-gradient-to-r from-pink-500 to-amber-600 bg-clip-text text-transparent font-semibold'>SHOMMO KHASTAGIR</i></h1>

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-5 text-[14px]'>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Action Buttons & Burger Icon */}
        <div className='flex items-center gap-4'>
          <a href="#LOGin" className='text-[16px]'>LOGin</a>
          <a
            href="#SignUp"
            className='font-bold text-[16px] bg-rose-700 rounded-l h-[30px] w-[70px] flex justify-center items-center'
          >
            SignUp
          </a>

          {/* Burger Icon (Visible on Small Screens) */}
          <div className='md:hidden'>
            <button onClick={toggleMenu} className='text-2xl'>
              <CiMenuBurger />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden absolute top-[60px] left-0 w-full bg-gradient-to-br from-rose-900 to-blue-950 text-white'>
          <ul className='flex flex-col gap-4 p-4 text-[14px]'>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Header;
