import React from 'react'
import img1 from "../../assets/pictures/image1.jpeg"
import img4 from "../../assets/pictures/image4.jpeg"
import img3 from "../../assets/pictures/image3.jpeg"
import img2 from "../../assets/pictures/image2.jpeg"
import Featured from '../Featured/Featured'
export default function Home() {
  return (
   <>
   <section className='min-h-screen bg-gradient-to-r from-blue-500 to-main'>
    <div className='container mx-auto p-5 flex justify-between items-center flex-wrap'>
        <div className='ml-6'>
            <h1 className='text-white font-bold text-4xl'>Discover amazing <span className='text-[#FECE00]'>products</span></h1>
            <p className='w-1/2 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime a inventore facilis at officiis eaque dolor assumenda non quia accusantium!</p>
            <div className='mt-10 w-1/3 flex gap-2 flex-wrap'>
                <button className='bg-white px-3 py-2 rounded'>shop now</button>
                <button className='bg-white px-3 py-2 rounded'>view electronics</button>
            </div>
        </div>
   <div className=' mt-14 mr-11 grid grid-cols-2 gap-3 gap-x-3'>
   <div className='size-[200px]'>
   <img src={img1} className='w-full  h-full object-cover' alt="" />
   </div>
   <div className='size-[200px]'>
   <img src={img2} className='w-full  h-full object-cover' alt="" />
   </div>
   <div className='size-[200px]'>
   <img src={img3} className='w-full  h-full object-cover' alt="" />
   </div>
   <div className='size-[200px]'>
   <img src={img4} className='w-full h-full object-cover' alt="" />
   </div>
   </div>
   </div>
   </section>

   <section>
    <Featured />
   </section>
   </>
  )
}
