import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function ProductDetails() {
    let {id}=useParams();
    console.log(id)
let [product,setproduct]=useState({})
let [allproduct,setallproduct]=useState([])
let [filtered,setfiltered]=useState([])
  function getproduct(id) {
  axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    .then(({ data }) => {
      setproduct(data.data)
      getallproducts(data.data.category.name)
    })
    .catch(console.log)
}
function handle(id){
    getproduct(id)
}
function getallproducts(categoryName) {
  axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
    .then(({ data }) => {
      const all = data.data

      setallproduct(all)

      const related = all.filter(
        (item) => item.category.name === categoryName
      )

      setfiltered(related)
    })
    .catch(console.log)
}

useEffect(() => {
  getproduct(id)
}, [id])

useEffect(() => {
  console.log(allproduct)
}, [allproduct])

useEffect(() => {
  console.log(filtered)
}, [filtered])

  return (
    <>
    <section className='container w-[85%] mx-auto'>
    <section >
<div className='flex justify-between flex-wrap container w-[85%]'>
<div className='md:w-1/3 sm:w-[85%] mx-auto shadow-sm'>
    <img src={product?.imageCover} className='w-full' alt="" />
</div>
    <div className="mt-20  ">

        <div className="p-5">
          <span className="text-sm">{product?.category?.name}</span>

          <h2 className="text-2xl font-bold">{product?.title}</h2>

          <p>
            {product?.description?.split(" ").slice(0, 5).join(" ")}...
          </p>

          <div>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
          </div>

          <div className="flex justify-between">
            <div className="flex items-center gap-4">
              <p className="text-2xl font-bold">${product?.price}</p>
              <p className="text-xl text-gray-500">
                ${(product?.price * 0.9).toFixed(2)}
              </p>
            </div>

            <p className="text-green-800 font-semibold">in stock</p>
          </div>

          <button className="h-[30px] bg-main text-white rounded w-full my-10">
            add to cart
          </button>
        </div>
      </div>



</div>



    </section>
    <section className='mt-20'>

        <h2 className='text-center text-3xl font-bold'>related product</h2>
    </section>
    <div className="grid my-7 gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  mt-20">
{filtered.map((item) => (
    <Link to={`/productDetails/${item._id}`} onClick={()=>handle(item._id)}>
      <div className="border rounded shadow-sm">
        <img
          src={item.imageCover}
          className="h-[300px] w-full rounded"
          alt={item.title}
        />

        <div className="p-5">
          <span className="text-sm">{item.category.name.split(" ").slice(0, 2).join(" ")}</span>

          <h2 className="text-xl">{item.title}</h2>

          <p>
            {item.description.split(" ").slice(0, 5).join(" ")}...
          </p>

          <div>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
            <i className="fa-solid fa-star text-yellow-500"></i>
          </div>

          <div className="flex justify-between">
            <div className="flex items-center gap-4">
              <p className="text-2xl font-bold">${item.price}</p>
              <p className="text-xl text-gray-500">
                ${(item.price * 0.9).toFixed(2)}
              </p>
            </div>

            <p className="text-green-800 font-semibold">in stock</p>
          </div>

          <button className="h-[30px] bg-main text-white rounded w-full mt-5">
            add to cart
          </button>
        </div>
      </div>
    </Link>
  ))}
  </div>
    </section>
    </>
  )
}
