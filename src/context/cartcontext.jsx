import React, { createContext } from 'react';
import axios from 'axios'; 

export let Cart = createContext();

export default function Cartcontext({ children }) {
function getcart (){
  return axios.get("https://ecommerce.routemisr.com/api/v1/cart",{
    headers:{
      token: localStorage.getItem("usertoken")
    }
  }).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}
function remove(id){
    return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
    headers:{
      token: localStorage.getItem("usertoken")
    }
  }).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}
function all(){
      return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart`,{
    headers:{
      token: localStorage.getItem("usertoken")
    }
  }).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}
function update(id,pcount){
    return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
      count:pcount
    },{
    headers:{
      token: localStorage.getItem("usertoken")
    }
  }).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}
function add(productid) {
  return axios.post(
    "https://ecommerce.routemisr.com/api/v1/cart",
    { productId: productid },
    {
      headers: {
        token: localStorage.getItem("usertoken")
      }
    }
  ).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })
}

  return (
    <Cart.Provider value={{ add,getcart,remove,all,update }}>
      {children}
    </Cart.Provider>
  );
}

