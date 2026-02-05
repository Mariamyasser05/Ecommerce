import axios from 'axios'
import { Formik, useFormik } from 'formik'
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Checkout() {
let {cartid}=useParams()

const[paymentmethod,setpaymentmethod]=useState("cash")
let forrmik =useFormik({
  initialValues:{
    shippingAddress:{
    details : "",
    phone:"",
    city:""
    }
  },
  onSubmit:handlecashpayment
})
function handlecashpayment(values){
  if(paymentmethod=="cash"){
axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,values,
 { headers:{
    token:localStorage.getItem("usertoken")
  }
}
).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}
else{
 axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=http://localhost:5173`,values,
 { headers:{
    token:localStorage.getItem("usertoken")
  }
}
).then((res)=>{
    window.open(res.data.session.url)
  }).catch((err)=>{
    console.log(err)
  })
}
}
  return (
   <section >
    <div>
    <header>
      <h2 className='font-bold ml-5 mt-10 text-2xl'>Checkout</h2>
    </header>
    <div className='flex flex-wrap '>
    <div className='container p-5 mt-7 border w-1/2 ml-4'>
      <div >
        <h3 className='font-bold mb-4'>shipping information</h3>
      </div>
      <form onSubmit={forrmik.handleSubmit} action="">
        <div>
   <div className='flex flex-wrap justify-between '>
  <div className="mb-5">
    <label htmlFor="fname" className="block mb-2.5 text-sm font-medium text-heading">First name</label>
    <input type="text" id="fname" className="bg-neutral-secondary-medium  rounded  border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div className="mb-5">
    <label htmlFor="lname" className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
    <input type="text" id="lname" className="bg-neutral-secondary-medium  rounded border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
</div>

   <div className='flex flex-wrap justify-between'>
  <div className="mb-5">
    <label htmlFor="city" className="block mb-2.5 text-sm font-medium text-heading">city</label>
    <input onChange={forrmik.handleChange} type="text" name='city' id="city" className="bg-neutral-secondary-medium  rounded border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div className="mb-5">
    <label htmlFor="phone" className="block mb-2.5 text-sm font-medium text-heading">Phone</label>
    <input type="tel" onChange={forrmik.handleChange} name='phone' id="phone" className="bg-neutral-secondary-medium border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  </div>
  <div>
     <label htmlFor="address" className="block mb-2.5 text-sm font-medium text-heading">address</label>
    <input type="tel" id="address" className="bg-neutral-secondary-medium rounded  border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
    <div>
     <label htmlFor="details" className="block mb-2.5 text-sm font-medium text-heading">Details</label>
    <input type="text" onChange={forrmik.handleChange} name='details' id="details" className="h-20 bg-neutral-secondary-medium  rounded border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="" required />
  </div>
  <div className='ml-6 mt-3'>
    <h4>payment method </h4>
    <input onChange={()=>setpaymentmethod("cash")} type="radio" value="cash" name='payment'/>
    <label htmlFor=""  className=" mb-2.5 text-sm  text-heading">cash on delivery</label>
    <br />
    <input type="radio" onChange={()=>setpaymentmethod("online")}  value="online" name='payment'/>
    <label htmlFor=""  className=" mb-2.5 text-sm  text-heading">online payment</label>
  </div>


        </div>
         <button  type="submit"className='bg-main text-white py-2 px-6 rounded text-center mt-4 w-[50%] ml-4'>place order </button>
    </form>
    </div>
    <div></div>
    </div>
    <div>
     
    </div>
    </div>
   </section>
  )
}
