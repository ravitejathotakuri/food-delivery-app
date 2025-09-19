import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../StoreContext/StoreContext'
import FoodItems from '../FoodItems/FoodItems'

const FoodDisplay = ({category}) => {
    const {food_list}=useContext(StoreContext)
  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className='food-display-items'>
            { food_list?.map((items)=>{
              if(category==='all' || category===items.category){
                return <FoodItems id={items._id} 
                name={items.name} 
                image={items.image} price={items.price} description={items.description} category={items.category}/>
              }
                
            })

            }

        </div>
    </div>
  )
}

export default FoodDisplay