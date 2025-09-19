import React, { useState } from 'react'
import './Login.css'
import { assets } from '../../assests/assets'

const Login = ({setShowLogin}) => {
    const [currentState,setCurrentState]=useState('Login')
  return (
    <div className='login-popup'>
        <form className='login-popup-container'>
           <div className='login-popup-title'>
            <h2>{currentState}</h2>
            <img src={assets.cross_icon} onClick={()=>{setShowLogin(false)}} alt='image'/>
           </div>
           <div className='login-popup-input'>
             {currentState==='Login'?<></>:<input type='text' required placeholder='Your name'/>}
             <input type='email' required placeholder='Your email'/>
             <input type='password' required placeholder='Password'/>
           </div>
           <button>{currentState==='Login'?'Login':'Create account'}</button>
           <div className='login-popup-condition'>
            <input type='checkbox' required/>
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
           </div>
           {currentState==='Login'?
           <p>Create a new account? <span onClick={()=>{setCurrentState('Sign Up')}}>Click here</span></p>
           :<p>Already have an account? <span onClick={()=>{setCurrentState('Login')}}>Login here</span></p>
           }
        </form>

    </div>
  )
}

export default Login