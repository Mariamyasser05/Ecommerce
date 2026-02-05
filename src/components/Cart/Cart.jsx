import React, { useContext, useEffect, useState } from 'react'
import { Cart } from '../../context/cartcontext';
import { Link } from 'react-router-dom';


export default function Cart1() {
const [products,setproducts]=useState([])
const [total,settotal]=useState(0)
const [cartid,setcartid]=useState(null)
  let{getcart}=useContext(Cart)
  let{remove,all,update}=useContext(Cart)
  function gets(){
    getcart().then((res)=>{
      setproducts(res.data.data.products)
      settotal(res.data.data.totalCartPrice)
      setcartid(res.data.cartId)
    }).catch((err)=>{
      console.log(err)
    })
  }
  useEffect(()=>{
gets()
  })
  function removecart(productId){
    remove(productId).then((res)=>{
      console.log(res)
      setproducts(res.data.data.products)
    }).catch((err)=>{
      console.log(err)
    })
  }
  function removeall(){
all().then((res)=>{
      console.log(res)
      setproducts([])
    }).catch((err)=>{
      console.log(err)
    })
  }

  function ucart(productId,count){
update(productId,count).then((res)=>{
     gets()
    }).catch((err)=>{
      console.log(err)
    })
  }
  return (
    <>
    {products.length!=0? <section>
      <div>
    <div className='flex justify-between flex-row containwe w-[85%] p-5'>
      <h1 className='font-bold text-2xl'> Shopifya
        </h1>
        <button onClick={removeall} className='text-red-500'>clear cart</button>
        
        
        </div>    
<div className='flex w-[85%] my-10 gap-20 flex-wrap'>
<div className='w-3/4 '>
  
  <table className="w-full text-sm text-left rtl:text-right text-body my-5">
    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
      <tr>
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Qty
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
     {products.map((item=> <tr key={item.product._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4">
          <img src={item.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt={item.product.title} />
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {item.product.title}
        </td>
        <td className="px-6 py-4">
          <form className="max-w-xs mx-auto">
            <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
            <div className="relative flex items-center">
              <button onClick={()=>ucart(item.product._id,item.count -1)} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
              </button>
              <span className='mx-2'>{item.count}</span>
              <button onClick={()=>ucart(item.product._id,item.count +1)} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
              </button>
            </div>
          </form>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {item.price}
        </td>
        <td className="px-6 py-4">
         <button className='text-red-500' onClick={()=>removecart(item.product._id)}> Remove</button>
        </td>
      </tr>))}
  
    </tbody>
  </table>
</div>
<div className='flex-1 border shadow-md container p-3 max-xl:w-full'>
  <h2 className='font-bold text-xl'>Order summary</h2>
  <div className='flex justify-between mx-auto my-2'>
    <h4 className=' font-semibold '>subtotal({products.length}) items :</h4>
    <p className=' font-semibold '>${total}</p>
  </div>
  <div className='flex justify-between mx-auto my-2'>
    <h4 className=' font-semibold '>shipping</h4>
    <p className='text-green-500 font-semibold '>free</p>
  </div>
  <div className='flex justify-between mx-auto my-2'>
    <h4 className=' font-semibold '> tax</h4>
    <p className=' font-semibold '>14%</p>
  </div>
  <hr />
  <div className='flex justify-between mx-auto my-2'>
     <h4 className=' font-semibold '> total</h4>
    <p className=' font-semibold '>{total + total*14/100}</p>
  </div>
  <Link to={`/checkout/${cartid}`}>
  <div className='bg-main px-5 py-3 rounded text-center mt-5'>
    <p className="text-white">proceed to checkout
    </p>
    </div></Link>
     <Link to={"/home"}>
  <div className=' px-5 py-3 rounded text-center border mt-2'>
    <p className="text-black">continue shopping
    </p>
    </div></Link>
</div>
</div>




      </div>
    </section> : <section>
      <div className='mt-20 flex justify-center items-center'>
<i class="fa-solid fa-cart-arrow-down text-9xl"></i>
</div>
      <div className=' flex justify-center items-center flex-col mt-5'>
<p>your cart is empty</p>
<Link to={"/home"} className='bg-main w-1/6 text-white text-center py-2 px-5' >start shoping</Link>
</div>
      
      </section>}
   
    </>
  )
}
