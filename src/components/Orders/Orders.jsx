import React, { useEffect, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import axios from 'axios'

export default function Orders() {

  const token = localStorage.getItem("usertoken")
  const { id } = jwtDecode(token)

  const [last, setLast] = useState(null)

  function userorders() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`)
      .then((res) => {
        const orders = res.data
        setLast(orders[orders.length - 1])
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    userorders()
  }, [])

  if (!last) {
    return <div className="text-center py-10">Loading orders...</div>
  }

  return (
    <section>
      <div className='w-[85%] mx-auto'>
        <header>
          <h2 className='text-3xl font-bold mb-3'>My Orders</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </header>

        <div className='p-5 shadow-lg rounded-lg border my-10'>
          <header className='flex items-center justify-between border-b mb-5 pb-3'>
            <h3>Order #{last.id}</h3>
            <div>
              <p>${last.totalOrderPrice}</p>
              <p>{last.cartItems.length} items</p>
            </div>
          </header>

          {last.cartItems.map((item) => (
            <div key={item._id} className='flex justify-between items-center mb-3'>
              <div className='flex items-center gap-5'>
                <img
                  src={item.product.imageCover}
                  className='w-[100px] rounded-lg'
                  alt={item.product.title}
                />
                <div>
                  <p className='font-semibold'>{item.product.title}</p>
                  <p>Quantity: {item.count}</p>
                </div>
              </div>
              <p>${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
