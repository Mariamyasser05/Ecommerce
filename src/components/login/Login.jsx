import axios from 'axios';
import { useFormik } from 'formik'
import React, { useState } from 'react'
import { useContext } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import * as YUP from "yup"
import Provider, { context } from '../../context/Context';
import Spinner from '../spinner/spinner'

export default function Login() {
   let {token,settoken}= useContext(context)
  let [isloading,setisloading]=useState(false);
let navigate=useNavigate();
  function handlogin(values){
    setisloading(true);
         console.log(values);
        axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",values)
        .then((res)=>{
            console.log(res.data.token);
            localStorage.setItem("usertoken",res.data.token)
            settoken(res.data.token)
            setisloading(false);
            navigate("/home")
            
        }

        ).catch(
            (err)=>{
                console.log(err);
                
            }
        )
  }


 let validation = YUP.object().shape({
email:YUP.string().email("the email is invalid").required("required"),
password:YUP.string().required("required").matches(/[A-Z][A-Za-z0-9@#$%^&*!]{7,}/),

  })
let formik=useFormik({
    initialValues:{
        email:"",
        password:"",

    },
    validationSchema:validation,
    onSubmit:handlogin
})


  return (
     <>
    <section className='py-10'>
<header className='text-center mx-auto '>
    <p className='text-main font-semibold mb-2 text-lg'>Shopifya</p>
    <h2 className='text-2xl font-bold'>sign in to your Account </h2>
    <p className='mt-3'>OR <Link to={"/register"} className='text-main '> create a new account</Link></p>
</header>


<form onSubmit={formik.handleSubmit} className="max-w-sm mx-auto my-4 bg-white border rounded-md shadow p-3 px-5">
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
   <div className='flex justify-between'>
  <div className="flex items-start mb-5">
    <label htmlFor="remember-alternative" className="flex items-center h-5">
      <input  onChange={formik.handleChange} onBlur={formik.handleBlur}  id="remember-alternative" type="checkbox" defaultValue className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
      <p className="ms-2 text-sm font-medium text-heading select-none">remember me </p>
    </label>
  </div>
  <p className='text-sm text-main'>Forgot password</p>
  </div>
  <div className=' flex justify-center'>
  <button type="submit"  className="text-white w-full text-center bg-main box-border border border-transparent rounded hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 h-[45px] focus:outline-none">{isloading?<Spinner></Spinner>:"sign in"} </button>
  </div>
</form>



    </section>
    
    
    
    </>
  )
}
