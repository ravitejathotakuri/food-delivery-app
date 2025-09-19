
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import OrderPlaced from './pages/OrderPlaced/OrderPlaced';
import Footer from './components/Footer/Footer';
import { useState } from 'react';
import Login from './components/Login/Login';

function App() {
   const [showLogin,setShowLogin]=useState(false)
  return (
    <>
    {showLogin?<Login setShowLogin={setShowLogin}/>:<></>}
    <Navbar setShowLogin={setShowLogin} showLogin={showLogin}/>
    <div className="App" id='app'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<OrderPlaced/>}/>
      </Routes>
    </div>
    <Footer/>
    </>
  );
}

export default App;
