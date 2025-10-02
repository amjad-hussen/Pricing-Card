import React, { useState } from 'react';
import Links from './links';
import { Menu, X } from 'lucide-react';

const nabigationData = [
  {
    "id": 1,
    "name": "Home",
    "path": "/"
  },
  {
    "id": 2,
    "name": "About",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Blog",
    "path": "/blog"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact"
  }
]


const Navbar = () => {
  const [open, setOpen] =useState(false)

  const links = nabigationData.map(link => <Links key={link.id} link={link}> </Links>)


  return (
    <div className='flex justify-between container mx-auto'>
      <span onClick={() => setOpen(!open)} className='flex items-center'>
        {
          open ? <X className='md:hidden'></X> : <Menu  className='md:hidden'></Menu>
        }
        <ul className={`bg-amber-600 ${open ? "top-8" :" -top-50"} absolute duration-1000 rounded-lg `}>
          {links}
        </ul>

        
        <h3 className='text-xl font-bold ml-4'>TOM TOURS </h3>
      </span>
{/* 
      <ul className='md:flex hidden'>
        {
          links
        }
      </ul> */}
{/* 
      <button className='btn'> Sign In</button> */}






      {/* <ul className='flex'>
                {
                    nabigationData.map(route =><li className='mr-10'>
                        <a href={route.path}> {route.name}</a>
                        </li> )
                }
            </ul> */}






      {/* <ul className='flex'>
                <li className='mr-10'><a href="/"> Home</a></li>
                <li className='mr-10'><a href="about"> About</a></li>
                <li className='mr-10'><a href="blog"> Blog</a></li>
                <li className='mr-10'><a href="premium"> Premium</a></li>
            </ul> */}

    </div>
  );
};

export default Navbar;