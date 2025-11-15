import React from 'react'
import Header from '../Component/Header'
import DogCard from '../Component/DogCard'
import TopSellingDogs from '../Component/TopSeling'
import Footer from '../Component/Footer'


export default function ProductInfo() {
    return (
    
            <div className='w-full flex flex-col h-[200vh] bg-[#171F12]'>
                <Header />
               <DogCard />
         <div className='w-full h-[200vh] bg-[#171F12]'>
               <div className=" text-white py-12 px-4 -mt-[200px]">
               <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10 relative ">
                 <span className="border-l-4 text-center border-green-500 pl-2"> Related Dogs </span>
               </h2>
                <TopSellingDogs/>
               </div>

            </div>
            
             <Footer/>
        </div>
    )
}
