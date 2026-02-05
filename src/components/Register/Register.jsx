import axios from 'axios';
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import * as YUP from "yup"
import Spinner from '../spinner/spinner';
import { useContext } from 'react';
import { context } from '../../context/Context';

export default function Register() {
 let {token,settoken}= useContext(context)
let navigate =useNavigate();
 let [isloading,setisloading]=useState(false);
 function handleregister(values){
  setisloading(true);
         console.log(values);
        axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
        .then((res)=>{
            console.log(res);
            localStorage.setItem("usertoken",res.data.token)
            settoken(res.data.token)
            setisloading(false);
            navigate("/");
            
        }

        ).catch(
            (err)=>{
                console.log(err);
                
            }
        )
  }



 let validation = YUP.object().shape({
name:YUP.string().min(3,"the name must be at least 3 ").max(20,"the name must not exceed 20 letters").required("required"),
email:YUP.string().email("the email is invalid").required("required"),
password:YUP.string().required("required").matches(/[A-Z][A-Za-z0-9@#$%^&*!]{7,}/),
rePassword:YUP.string().required("required").oneOf([YUP.ref("password")],"the pass should be the same"),
phone:YUP.string().required("required")
  })
let formik=useFormik({
    initialValues:{
        name:"",
        email:"",
        password:"",
        rePassword:"",
        phone:""
    },
    validationSchema:validation,
    onSubmit: handleregister
})



  return (
    <>
    <section className='py-10'>
<header className='text-center mx-auto '>
    <p className='text-main font-semibold mb-2 text-lg'>Shopifya</p>
    <h2 className='text-2xl font-bold'>Create Your Account </h2>
    <p className='mt-3'>OR <Link to={"/login"} className='text-main '>sign in to your existing account</Link></p>
</header>


<form onSubmit={formik.handleSubmit} className="max-w-sm mx-auto my-4 bg-white border rounded-md shadow p-3 px-5">
      <div className="mb-5">
    <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading">Name</label>
    <input onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.name} type="text" name="name" id="name" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="enter your name" required />
  </div>
  { formik.touched.name && formik.errors.name ?<p className='text-red-500 text-xs'>{formik.errors.name}</p> :null}
  <div className="mb-5">
    <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
    <input  onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} type="email" name="email" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="name@flowbite.com" required />
  </div>
   { formik.touched.email && formik.errors.email ?<p className='text-red-500 text-xs'>{formik.errors.email}</p> :null}
  <div className="mb-5">
    <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
    <input  onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password} type="password" name="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="create password" required />
  </div>
   { formik.touched.password && formik.errors.password ?<p className='text-red-500 text-xs'>{formik.errors.password}</p> :null}
    <div className="mb-5">
    <label htmlFor="repassword" className="block mb-2.5 text-sm font-medium text-heading"> confirm your password</label>
    <input  onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.rePassword} type="password" name="rePassword" id="repassword-alternative" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="create password" required />
  </div>
   { formik.touched.rePassword && formik.errors.rePassword ?<p className='text-red-500 text-xs'>{formik.errors.rePassword}</p> :null}
    <div className="mb-5">
    <label htmlFor="number" className="block mb-2.5 text-sm font-medium text-heading">phone number</label>
    <input  onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.phone} type="tel"name="phone" id="number" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="enter your number" required />
  </div>
   { formik.touched.number && formik.errors.number ?<p className='text-red-500 text-xs'>{formik.errors.number}</p> :null}
  <div className="flex items-start mb-5">
    <label htmlFor="remember-alternative" className="flex items-center h-5">
      <input  onChange={formik.handleChange} onBlur={formik.handleBlur}  id="remember-alternative" type="checkbox" defaultValue className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
      <p className="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" className="text-fg-brand hover:underline">terms and conditions</a>.</p>
    </label>
  </div>
  <div className=' flex justify-center'>
  <button type="submit" className="text-white w-full text-center bg-main box-border border border-transparent rounded hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">{isloading?<Spinner />:"create account"}</button>
  </div>
</form>



    </section>
    
    
    
    </>
  )
}
