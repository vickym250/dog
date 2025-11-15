import React from 'react'
import Header from '../Component/Header'
import HeroSection from '../Component/Hero'
import TrendyDogCard from '../Component/TrendingDog'
import TopSellingDogs from '../Component/TopSeling'
import CustomerReviews from '../Component/CustomarReview'
import BestDogsSection from '../Component/BestDogSection'
import Footer from '../Component/Footer'

export default function Home() {
  return (
    <>
     <div  className='w-full h-[200vh] background'>
     <Header/>
      <HeroSection/>
      <TrendyDogCard/>
        
    </div>
    <div className='w-full h-[200vh] bg-[#171F12]'>
      <div className=" text-white py-12 px-4 -mt-[200px]">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10 relative ">
        <span className="border-l-4 text-center border-green-500 pl-2">Our Top Selling</span>
      </h2>
       <TopSellingDogs/>
      </div>
      <CustomerReviews/>
      <BestDogsSection/>
      <Footer/>
    </div>
     
  </>
  )
}
