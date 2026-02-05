
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/home/home'
import About from './components/about/about'
import Notfound from './components/notfound/notfound'
import Layout from './components/Layout/Layout'
import Cart from './components/Cart/Cart'
import Contact from './components/contact/contact'
import Wishlist from './components/Wishlist/Wishlist'
import Orders from './components/Orders/Orders'
import Login from './components/login/Login'
import Pass from './components/Pass/Pass'
import Register from './components/Register/Register'
import ProductDetails from './components/ProductDetails/ProductDetails'
import Protect from './components/Protect/Protect'
import Provider from './context/Context'
import Cartcontext from './context/cartcontext'
import Checkout from './components/Checkout/Checkout'
Checkout
function App() {

let x = createBrowserRouter([
  {path:"",element:<Layout></Layout>,children:[
 {path:"home",element: <Protect><Home></Home></Protect>},
  {index:true,element:<Protect><Home></Home></Protect>},
  {path:"about",element: <Protect><About></About></Protect>},
  {path:"*",element: <Notfound></Notfound>},
  {path:"login",element: <Login></Login>},
  {path:"allorders",element: <Protect><Orders></Orders></Protect>},
  {path:"wishlist",element: <Protect><Wishlist></Wishlist></Protect>},
  {path:"contact",element: <Protect><Contact></Contact></Protect>},
  {path:"Cart",element: <Protect><Cart></Cart></Protect>},
  {path:"productDetails/:id",element: <Protect><ProductDetails></ProductDetails></Protect>},
  {path:"forget-pass",element: <Pass></Pass>},
  {path:"register",element: <Register></Register>},
  {path:"Checkout/:cartid",element: <Protect><Checkout></Checkout></Protect>},

  ]}
 
])
  return (
    <>
    <Provider>
      <Cartcontext>
 <RouterProvider router={x}></RouterProvider>
 </Cartcontext>
</Provider>
    </>
  )
}

export default App
