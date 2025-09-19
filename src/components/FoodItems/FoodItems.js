import React, { useContext} from 'react';
import './FoodItems.css'
import { assets } from '../../assests/assets';
import { StoreContext } from '../StoreContext/StoreContext';

const FoodItems = ({id,name,price,description,image,catogery}) => {
    const {cardItems,addToCard,removeFromCard}=useContext(StoreContext);
  return (
    <div className='food-items'>
        <div className='food-items-img-container'>
        <img src={image} alt='image'/>
        {!cardItems[id]?
        <img src={assets.add_icon_white} alt='image' className='add-icon' onClick={()=>addToCard(id)}/>
        :<div className='food-item-counter'>
            <img src={assets.remove_icon_red} alt='image'onClick={()=>removeFromCard(id)}/>
            <p>{cardItems[id]}</p>
            <img src={assets.add_icon_green} alt='image' onClick={()=>addToCard(id)}/>
        </div>}
        </div>
        <div className='food-item-name-rating'>
            <p>{name}</p>
            <img src={assets.rating_starts} alt='image'/>
        </div>
        <p className='food-item-description'>{description}</p>
        <p className='food-item-price'>${price}</p>
    </div>
  )
}

export default FoodItems