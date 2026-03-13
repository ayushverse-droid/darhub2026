import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home/Home'
import AuthPage from './Login-Signup/AuthPage'
import BookDrone from './Booking/BookDrone'
import MyOrders from './MyOrders/MyOrders'
import OrderDashboard from './UserDashboard/OrderDashboard'
import BottomNav from './Components/BottomNav'

const App = () => {
  return (
  <>
   <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/login-signup" element={<AuthPage />} />
       <Route path="/book-drone" element={<BookDrone />} />
       <Route path="/my-orders" element={<MyOrders />} />
       <Route path="/order-dashboard" element={<OrderDashboard/>} />
    </Routes>
    <BottomNav/>
  </>
   
  )
}

export default App