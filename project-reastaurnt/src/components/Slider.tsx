"use client"
import React, { useState, useEffect } from 'react';
import Image from 'next/image';


const data =[
    {
        id: 1,
        title: "always fresh & always crispy & always hot",
        img:"/slide1.png"
    },
    {
        id: 2,
        title: "we deliver your order wherever you are in NY",
        img:"/slide2.png"
    },
    {
        id: 3,
        title: "the best pizza to share with your family",
        img:"/slide3.jpg"
    },
]





const Slider = () => {
    const [currentSlide, setCurrentSlide] = useState(2);
    useEffect(() =>{
        const intervali = setInterval(
            () =>
                setCurrentSlide((prev) => (prev === data.length-1? 0 : prev + 1)),
            2000
            
        );
        return ()=> clearInterval(intervali)
    },[])
    return (
        <div className='flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] lg:flex-row bg-fuchsia-50'>
            {/* text slider */}
            <div className='flex-1 flex flex-col justify-center items-center gap-8 text-red-500 font-bold'>
                <h1 className='text-center md:p-10 text-5xl p-4 uppercase md:text-6xl xl:text-7xl'>
                    {data[currentSlide].title}
                </h1>
                <button className='bg-red-500 text-white py-4 px-8   hover:bg-red-600 transition duration-300'>Order Now</button>
            </div>
            {/* img slider */}
            <div className=' w-full relative flex-1'>
                    <Image
                    src={data[currentSlide].img}
                    alt="slider image"
                    fill
                    className='object-cover'
                    />
            </div>
            
        </div>
    );
}

export default Slider;

