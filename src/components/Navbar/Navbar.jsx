import React, { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Provider, { context } from '../../context/Context'


export default function Navbar() {
  let navigate=useNavigate()
  function handllogout(){
localStorage.removeItem("usertoken")
settoken(null)
navigate("/register")
  }
   let {token,settoken}= useContext(context)
  return (
  <>

<nav className="bg-white sticky w-full z-20 top-0 start-0 border-b border-default">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <div className='flex justify-between gap-12 '>
<Link to={"/"} className="text-main text-xl font-bold">Shopifya</Link>
{token!=null?

 <div >
<ul className='flex justify-between gap-4 '>
<li>
  <Link to={"/cart"} className='text-gray-500' >cart</Link>
</li>


<li>
  <Link to={"/"} className='text-gray-500'>product</Link>
</li>
</ul>



</div>       

 : null
}

</div>
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
      <span className="sr-only">Open main menu</span>
      <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
        
        <li>
          {token!=null?
          <Link onClick={handllogout} href="#" className="block py-1 px-6 rounded bg-main text-white">log out</Link>:
          <Link to={"/login"} href="#" className="block py-1 px-6 rounded bg-main text-white">sign in</Link>}
          
        </li>
      </ul>
    </div>
  </div>
</nav>


  </>
  )
}
