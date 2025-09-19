import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../components/StoreContext/StoreContext'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const {cardItems,food_list,removeFromCard,getTotalCartAmount}=useContext(StoreContext);
  const navigation=useNavigate()
  const handlePay=()=>{
    if(getTotalCartAmount()>0){
      navigation('/order');
    }else{
      alert('Your cart is empty. Please add some delicious items.')
      navigation('/');
    }
  }
  return (
    <div className='cart'>
      <div className='cart-items'>
        <div className='cart-items-title'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br/>
        <hr/>
        {food_list?.map((items,index)=>{
          if(cardItems[items._id]>0){
            return(
              <>
              <div className='cart-items-title cart-items-item'>
                <img src={items.image} alt='image'/>
                <p>{items.name}</p>
                <p>${items.price}</p>
                <p>{cardItems[items._id]}</p>
                <p>${items.price*cardItems[items._id]}</p>
                <p className='cart-cross-icon' onClick={()=>{removeFromCard(items._id)}}>X</p>
              </div>
              <hr/>
              </>
            )
          }
        })

        }
      </div>
      <div className='cart-bottom'>
        <div className='cart-total'>
          <h2>Cart Totals</h2>
        <div>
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
        </div>
         <button onClick={handlePay}>PROCEED TO CHECKOUT</button>
      </div>
      <div className='cart-promocode'>
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className='cart-promocode-input'>
              <input type='text' placeholder='promo code'/>
              <button>Submit</button>
            </div>
          </div>
      </div>
      </div>
    </div>
  )
}

export default Cart