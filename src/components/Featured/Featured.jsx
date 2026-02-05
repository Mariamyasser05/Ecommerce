import axios from 'axios';
import img1 from"../../assets/pictures/image1.jpeg"
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { Cart } from '../../context/cartcontext';
import Spinner from '../spinner/spinner';


export default function Featured() {
let { add }=useContext(Cart)
const [isloading,setisloading]=useState(false)
const [selected,setselected]=useState(null)
  function add1(productid) {
    setselected(productid)
       setisloading(true)
   add(productid).then((res)=>{
    console.log(res)
   }).catch((err)=>{console.log(err)}
  ).finally(()=>{
    setisloading(false)
  })
   
}
    let [products,setproducts] = useState([])

    function getallproducts(){
   
        axios.get("https://ecommerce.routemisr.com/api/v1/products")
           .then(({data})=>{
            setproducts(data.data)
            
        }

        ).catch(
            (err)=>{
                console.log(err);
                
            }
        )
    }
    useEffect(()=>{
        getallproducts();
    },[])
  return (
    <>
    <section className='container my-10 py-10 mx-auto'>
    <div className='mt-10 text-center '>
    <h1 className='text-black text-4xl font-bold'>Featured Products</h1>
    <p className='mt-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, laboriosam?</p>
    </div>

    <div className="grid my-7 gap-10 w-[85%] mx-auto md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {products.map((item) => (
    <div>
    <Link to={`productDetails/${item._id}`}>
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

      
        </div>
      </div>
    </Link>
       <button onClick={()=>add1(item._id)} className="h-[30px] bg-main text-white rounded w-full mt-5">
            {isloading && item._id==selected?<Spinner></Spinner>:"add to cart"}
          </button>
          </div>
  
  ))}
   
</div>

      
    </section>
    </>
  )}
