import { menu } from '@/components/data';
import React from 'react';
import Link from 'next/link';

const Menu = () => {
  return (
    <div className="p-4 lg:px-40 
                    h-[calc(100vh-6rem)] 
                    md:h-[calc(100vh-9rem)] 
                    flex flex-col md:flex-row items-center gap-4">
      {menu.map((category) => (
        <Link
          href={`/menu/${category.slug}`}
          key={category.id}
          className="w-full md:w-1/2 h-1/3 md:h-1/2 bg-cover bg-center p-8 flex flex-col justify-center"
          style={{ backgroundImage: `url(${category.img})` }}
        >
          <div className={`w-1/2 flex flex-col gap-4`}>
            <h1 className="uppercase font-bold text-3xl">{category.title}</h1>
            <p className="text-sm my-4">{category.desc}</p>
            <button
              className={`hidden 2xl:block bg-${category.color} text-${category.color === "black" ? "white":"red-500"}  py-2 px-4 rounded-md
              }`}
            >
              Explore
            </button>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Menu;

