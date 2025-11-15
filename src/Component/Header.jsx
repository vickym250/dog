import { Flashlight, Search, ShoppingBag, User } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
const products = [
  { id: 1, name: 'Apple iPhone 15' },
  { id: 2, name: 'Samsung Galaxy S24' },
  { id: 3, name: 'OnePlus 12' },
  { id: 4, name: 'Redmi Note 13' },
  { id: 5, name: 'Realme Narzo 60' },
];
export default function Header() {
  let [search, setsearch] = useState(false)
  console.log(search);

  const [query, setQuery] = useState('');


  const filteredProducts = query
    ? products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase())
    )
    : [];

  console.log(filteredProducts);



  return (
    <div className="w-full   bg-center  text-white">
      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-4 ">
        <div className="text-2xl font-bold text-white">🐶 DOGS</div>
        <div className="space-x-6 text-lg  hidden md:block">
          <Link to={'/'} className="hover:text-yellow-400  ">Home</Link>
          <a href="#" className="hover:text-yellow-400 ">About</a>
          <a href="#" className="hover:text-yellow-400 ">Contact</a>
            <Link to={'/signup'} className="hover:text-yellow-400  ">SignUp</Link>
        </div>
        <div className=' relative'>
          <div className='flex gap-10 items-center'>
            <div className='relative'>

              <input type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}

                className={` ${search ? 'w-[300px]' : 'w-10'}  rounded-2xl px-2  duration-200 h-10 border-2 `}


              />
              <div className=' absolute right-2 top-2' onClick={() => {
                setsearch(!search)
              }}><Search /></div>
            </div>
            <div><ShoppingBag /></div>
            <div><User /></div>
          </div>
          <div className='  w-[300px]   bg-white rounded-xl absolute left-0 top-11'>

            {filteredProducts.map((v, i)=>(
            <div className=' flex gap-2 p-2 '>
              <div><Search className='text-black' /></div> <div className='text-black'> {v.name}</div>
            </div>
              ))}

          </div>
        </div>
      </div>
    </div>
  )
}
