import React from 'react';
import Dashboard from './pages/Dashboard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Academic from './packages/Academic';
import Aviation from './packages/Aviation';
import Business from './packages/Business';
import Health from './packages/Health';
import HomeInsurance from './packages/HomeInsurance';
import Horti from './packages/Horti';
import Life from './packages/Life';
import MotorVehicle from './packages/MotorVehicle';
import PersonalAccident from './packages/PersonalAccident';
import Travel from './packages/Travel';
import Admin from './pages/Admin';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { PackageProvider } from './components/PackageContext';
import AdminDashboard from './pages/AdminDashboard';
import CreateUser from './pages/CreateUser';
import UpdateUser from './pages/UpdateUser';
import ContactUs from './pages/ContactUs';
import Faqs from './pages/Faqs';


function App() {
  return (
    <PackageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/academic" element={<Academic />} />
          <Route path="/aviation" element={<Aviation />} />
          <Route path="/business" element={<Business />} />
          <Route path="/health" element={<Health />} />
          <Route path="/home-insurance" element={<HomeInsurance />} />
          <Route path="/horti" element={<Horti />} />
          <Route path="/life" element={<Life />} />
          <Route path="/motor-vehicle" element={<MotorVehicle />} />
          <Route path="/personal-accident" element={<PersonalAccident />} />
          <Route path="/travel" element={<Travel />} />

          <Route path="/createUser" element={<CreateUser />} />
          <Route path="/updateUser/:id" element={<UpdateUser />} />
        </Routes>  
      </BrowserRouter>
    </PackageProvider>
  );
}

export default App;
