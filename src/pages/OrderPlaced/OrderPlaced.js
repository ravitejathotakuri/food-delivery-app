import React, { useContext } from 'react'
import './OrderPlaced.css'
import { StoreContext } from '../../components/StoreContext/StoreContext'
import { useNavigate } from 'react-router-dom'


const OrderPlaced = () => {
  const {getTotalCartAmount}=useContext(StoreContext)
  const navigate = useNavigate()
  const handle=(e)=>{
     if(getTotalCartAmount()>0){
      alert('Payment is Done')
      navigate('/')
     }else{
      alert('Your cart is empty. Please add some delicious items.');
       navigate('/')
     }
  }
  return (
    <form className='place-order' >
      <div className='place-order-left'>
        <p className='title'>Delivery Information</p>
        <div className='multi-fields'>
          <input type='text' placeholder='First name'/>
          <input type='text' placeholder='Last name'/>
        </div>
        <input type='email' placeholder='Email address'/>
        <input type='text' placeholder='Street'/>
        <div className='multi-fields'>
          <input type='text' placeholder='City'/>
          <input type='text' placeholder='State'/>
        </div>
        <div className='multi-fields'>
          <input type='text' placeholder='Pin code'/>
          <input type='text' placeholder='Country'/>
        </div>
        <input type='text' placeholder='Phone'/>
      </div>
      <div className='place-order-right'>
        <div className='cart-total'>
          <h2>Cart Totals</h2>
        <div className='cart-total-details'>
          <p>Subtotal</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr/>
        <div className='cart-total-details'>
          <p>Delivery Fee</p>
          <p>${getTotalCartAmount()===0?0:2}</p>
        </div>
        <hr/>
        <div className='cart-total-details'>
          <b>Total</b>
          <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
        </div>
         <button onClick={handle}>PROCEED TO PAYMENT</button>
      </div>
     </div>
    </form>
  )
}

export default OrderPlaced