import React from 'react';
import Menu from './Menu';
import Link from 'next/link';
import Carticon from './Carticon';
import Image from 'next/image';
const Navbar = () => {
    const user =false;
    return (
        
        <div className='h-12 text-red p-4 flex items-center justify-between text-red-500 uppercase border-b-2 border-b-red-500 md:h-24 lg:px-20 lx:px-40'>
            {/* left Navbar */}
            <div className='hidden md:flex gap-4 flex-1 '>
            <Link href="/">Homepage</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/contact">Contact</Link>
            </div>

            {/* LOGO */}
            <div className='text-xl md:font-bold flex-1 md:text-center'>MASSIMO</div>
            {/* MOBILE MENU */}
            <div className='md:hidden'>
                <Menu/>
            </div>
                {/* Right Navbar */}
            <div className='hidden md:flex gap-4 items-center flex-1 justify-end'>
                <div className='md:absolute top-3 r-2 lg:static flex items-center gap-2 cursor-pointer bg-orange-300 px-1 rounded-md'>
                    <Image src="/phone.png" alt="" width={20} height={20} />
                    <span>012 20 37 </span>
                </div>

                {!user ? 
                ( <Link href="/login">Login</Link>)
                :
                (<Link href="/order">Order</Link>)
                }
                <Carticon/>
            </div>
        </div>
    );
}

export default Navbar;
