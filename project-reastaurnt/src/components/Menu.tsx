"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Carticon from './Carticon';

const Links=[
    {id:1 ,title:"HomePage" , url:"/"} ,  
    {id:1 ,title:"Menu" , url:"/menu"} , 
    {id:1 ,title:"working" , url:"/"},
    {id:1 ,title:"Contact" , url:"/"},   
]
const Menu = () => {
    const[open, setOpen] =useState(false);
    const user =false;
    return (
<>
      <div>
            { 
            !open ?(<Image src={'/open.png'} alt='' width={20} height={20} onClick={()=>setOpen(true)}/>)
            :
            (<Image src={'/close.png'} alt='' width={20} height={20} onClick={()=>setOpen(false)}/>)
            } 
        </div>
{open &&(
<div className='bg-red-500 text-white absolute left-0 top-24 h-[calc(100vh-6rem)] flex flex-col items-center justify-center text-3xl w-full gap-8'>
            {Links.map(link=>(<Link href={link.url} key={link.id} onClick={()=>setOpen(false)}>{link.title}</Link>))}
        {!user?(
            <Link href="/login" onClick={()=>setOpen(false)}>Login</Link>
        )
        :
        (
        <Link href="/orders"onClick={()=>setOpen(false)}>Orders</Link>    
        )}

           <Link href={"./cart"} onClick={()=>setOpen(false)}>
            <Carticon/>   
          </Link>
           
</div> 
)}    
        </>
 );
}

export default Menu;

