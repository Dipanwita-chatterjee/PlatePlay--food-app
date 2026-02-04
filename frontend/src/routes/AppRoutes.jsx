import React from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import UserLogin from '../pages/auth/UserLogin';
import UserRegister from '../pages/auth/UserRegister';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';
import Home from '../pages/general/home';
import CreateFood from '../pages/food-partner/CreateFood';
import Profile from '../pages/food-partner/profile';
import Saved from '../pages/general/saved';

  const AppRoutes=()=>{

  return (
    <Router>
        <Routes>
            <Route path="/user/register" element={<UserRegister />}/>
            <Route path="/user/login" element={<UserLogin />}/>
            <Route path="/foodpartner/register" element={<FoodPartnerRegister />}/>
            <Route path="/foodpartner/login" element={<FoodPartnerLogin />}/>
            <Route path='/' element={<Home/>}/>
            <Route path='/create-food' element={<CreateFood />}/>
            <Route path ='/food-partner/:id' element={<Profile />}/>
            <Route path="/saved" element={<Saved />} />

        </Routes>
    </Router>
  )
}

export default AppRoutes
