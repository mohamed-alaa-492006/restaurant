import React from 'react';
import Image from 'next/image';
import { featuredProducts } from './data';
const Featured = () => {
    return (
        <div className='w-screen overflow-x-scroll text-red-500 ' >
    {/* WRAPPER */}
    <div className='w-max flex'>
{
    featuredProducts.map((item)=>(
        
    
        <div key={item.id} className='w-screen h-[60vh] flex flex-col items-center justify-around p-4 hover:bg-fuchsia-50  transition duration-300 md:w-[50vw] xl:w-[33vw] xl:h-[99vh]'>
  
        <div className='relative flex-1 w-full hover:rotate-[60deg] transition-all duration-500'>
            <Image src={item.img} className="object-contain" fill alt=""/>

        </div>
        <div className='flex-1 flex flex-col gap-4 justify-center items-center text-center'>
            <h1 className='text-xl font-bold uppercase xl:text-2xl 2xl:text-3xl'>{item.title}</h1>
            <p className='p-4 2xl:p-8'>{item.desc}</p>
            <span className='text-xl font-bold'>{item.price}</span>
            <button className='bg-red-500 p-2 text-white rounded-md'>Add to Cart</button>

        </div>
                
    </div>
    
    ))
}
     </div>
    {/* WRAPPER */}      
    </div>
    );
}

export default Featured;
