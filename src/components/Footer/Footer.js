import React from 'react'
import { assets } from '../../assests/assets'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer' id='Footer'>
        <div className='footer-content'>
           <div className='footer-content-left'>
            <img src={assets.logo} alt='image'/>
            <p>Welcome to our flavorful world! Explore a menu crafted with passion, where every dish is made from fresh ingredients and inspired by authentic recipes. Whether you’re craving comfort food or something new, we’ve got a plate waiting for you.</p>
            <div className='footer-social-content'>
               <img src={assets.facebook_icon} alt='image'/>
               <img src={assets.twitter_icon} alt='image'/>
               <img src={assets.linkedin_icon} alt='image'/>
            </div>  
           </div>
           <div className='footer-content-middle'>
              <h2>COMPANY</h2>
              <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
              </ul>
           </div>
           <div className='footer-content-right'>
             <h2>GET IN TOUNCH</h2>
             <p>+1-121-547-8766</p>
             <p>Tomato@gmail.com</p>
           </div>
        </div>
       <hr/>
       <p className='footer-copyright'>Copyright 2025 @ Tomato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer