import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
const login = () => {
    return (
        <>
            {/* pox */}
            <div className='p-4 h-[calc(100vh-6rem)]  md:h-[calc(100vh-9rem)] flex items-center justify-center'>
                <div className='h-full shadow-2xl rounded-md flex flex-col md:flex-row   md:w-full lg:w-[60%] 2xl:w-1/2'>
                    {/* img container */}
                    <div className='relative h-1/3 w-full md:h-full md:w-1/2'>
                        <Image src="/loginBg.png" className='object-cover -z-10' fill alt='' />
                    </div>
                    {/* form container */}
                    <div className='bg-white flex flex-col justify-between  p-8 gap-8 md:w-1/2 '>
                        <h1 className='text-3xl font-bold xl:text-3xl'>Welcome</h1>
                        <p className=''>Log into your account or create a new one using social buttons</p>
                        <button className='flex gap-4 p-4 ring-1 ring-orange-100 rounded-md'>
                            <Image src="/google.png" alt='' width={20} height={20} className='object-contain'  />
                            <span>Sign in with Google</span>
                        </button>
                        <button className='flex gap-4 p-4 ring-1 ring-blue-100 rounded-md ' >
                            <Image src="/facebook.png" alt='' width={20} height={20} className='object-contain' />
                            <span> Sign in with Facebook</span>
                        </button>
                        <p className="text-sm top-5">Have a problem? <Link href="/" className='underline'>Contact us</Link></p>
                    </div>
                </div>
            </div>

        </>
    );
}

export default login;