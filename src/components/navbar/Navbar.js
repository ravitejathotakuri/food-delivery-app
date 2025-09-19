import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assests/assets'
import { Link } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'
import { StoreContext } from '../StoreContext/StoreContext'
const Navbar = ({setShowLogin,showLogin}) => {
    const [menu,setMenu]=useState('')
    const {getTotalCartAmount}=useContext(StoreContext)
  return (
    <div className='navbar' id='navbar'>
        <nav className='navbar-content-container'>
          <HashLink to='/#root'><img src={assets.logo} alt='image' className='logo-icon'/></HashLink>
          <div className='navbar-left-side-content'>
            <ul>
                <HashLink smooth to='/#root' onClick={()=>{setMenu('home')}} className={menu==='home'?"active":''} >home</HashLink>
                <a href='#explore-menu' onClick={()=>{setMenu('menu')}} className={menu==='menu'?"active":''}>menu</a>
                <a href='#app-download' onClick={()=>{setMenu('mobile')}} className={menu==='mobile'?"active":''}>mobile app</a>
                <a href='#Footer' onClick={()=>{setMenu('contact')}} className={menu==='contact'?"active":''}>contact us</a>
            </ul>
           </div>
           <div className='navbar-right-side-content'>
            <a href='#food-display'> <img src={assets.search_icon} alt='image' className='search-icon'/></a>
             <div className='bag-dot-content'>
               <Link to='/cart'> <img src={assets.basket_icon} alt='image' className='bag-icon'/></Link>
                <div className={getTotalCartAmount()===0?'':'dot'}></div>
             </div>
             <button className={showLogin?"btn-sign-active":'btn-sign'} onClick={()=>{setShowLogin(true)}}>sign in</button>
           </div>
        </nav>
    </div>
  )
}

export default Navbar