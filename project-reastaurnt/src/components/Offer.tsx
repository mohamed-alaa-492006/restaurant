import React from 'react';
import Image from 'next/image';
import CountDown from './CountDown';

const Offer = () => {
    return (
        <div className="bg-black h-screen flex flex-col md:flex-row md:justify-between md:bg-[url('/offerBg.png')] md:h-[70vh]">
            {/* text container */}
            <div className='flex-1 flex flex-col justify-center items-center text-center gap-8 p-6'>
                <h1 className='text-white font-bold text-5xl xl:text-6xl'>Delicious Burger & French Fry</h1>
                <p className='text-white xl:text-xl'>progress simplify effective e-toilers and process-centric methods of empowerment. Quickly pontificate parallel</p>
                <CountDown/>
                <button className='text-white bg-red-500 py-3 px-6 rounded-md  text-center'>Order Now</button>
            </div>
            {/* text container */}
            {/* img container */}
            <div className='relative flex-1 w-full'>
                <Image src="/offerProduct.png" alt='' fill className='object-contain md:h-full'/>
            </div>       
        </div>
    );
}

export default Offer;
