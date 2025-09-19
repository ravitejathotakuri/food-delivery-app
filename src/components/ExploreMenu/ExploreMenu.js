import React from 'react'
import './ExploreMenu.css'
import '../../assests/assets'
import { assets, menu_list } from '../../assests/assets'

const ExploreMenu = ({category,setCategory}) => {
   
  // const scrollContainerRef = useRef(null)

  // useEffect(() => {
  //   const scrollContainer = scrollContainerRef.current
  //   if (!scrollContainer) return

  //   const handleWheel = (e) => {
  //     e.preventDefault()
  //     scrollContainer.scrollLeft += e.deltaY
  //   }

  //   scrollContainer.addEventListener('wheel', handleWheel)
  //   return () => {
  //     scrollContainer.removeEventListener('wheel', handleWheel)
  //   }
  // }, [])

  // const scrollLeft = () => {
  //   scrollContainerRef.current.style.scrollBehavior = 'smooth'
  //   scrollContainerRef.current.scrollLeft -= 900
  // }

  // const scrollRight = () => {
  //   scrollContainerRef.current.style.scrollBehavior = 'smooth'
  //   scrollContainerRef.current.scrollLeft += 900
  // }
  
  return (
    <div className='explore-menu' id='explore-menu'>
    {/* <div className='explore-menu-scroll'>   */}
     <h1>Explore our menu</h1>
     <p className='explore-menu-para'>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience,one delicious meal at a time.</p>
     {/* <img src={assets.arrow_left} className='left-arrow' onClick={scrollLeft}/> */}
     <div className='explore-menu-items' >
      {menu_list?.map((items,index)=>{
          return(
            <div key={index} className='explore-menu-item-list' onClick={()=>setCategory(prev=>prev===items.menu_name?'all':items.menu_name)}>
              <img src={items.menu_image} alt='image' className={category===items.menu_name?'active':''}/>
              <p>{items.menu_name}</p>
            </div>
          )
      })}
    {/* </div> */}
     </div>
     {/* <img src={assets.arrow_right} className='right-arrow' onClick={scrollRight}/> */}
     <hr/>
    </div>
  )
}

export default ExploreMenu