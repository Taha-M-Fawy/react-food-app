 import React, { useState } from 'react'
import Heading from '../../common/Heading'
import { dishes } from '../../data/Data'
import DishesProduct from './DishesProduct'
import './dishes.css'
 export default function Dishes(){

  const[menuItem , setMenuItems]= useState(dishes);

  const filterItem = (category)=> {
    const newItems = dishes.filter((item)=> item.category === category);
    setMenuItems(newItems);

    if(category == "all")
    {
      setMenuItems(dishes);
      return; 
    }
  };



   return (
     <>
       <section className='dishes'>
            <div className="scontainer">
                <Heading subtitle="Popular dishes" title="POPULAR DISHES"/>

                <div className="button">
                    <button onClick={() => filterItem("all")} className='btn1'>all</button>
                    <button onClick={() => filterItem("BURGER")} className='btn1'>BURGER</button>
                    <button onClick={() => filterItem("PIZZA")} className='btn1'>PIZZA</button>
                    <button onClick={() => filterItem("DRINK")} className='btn1'>BLUEBERRY SHAKE</button>
                    <button onClick={() => filterItem("PIZZA")} className='btn1'>CHICKEN CHUP</button>
                    <button onClick={() => filterItem("BURGER")} className='btn1'>ICE CREAM</button>
                    <button onClick={() => filterItem("DRINK")} className='btn1'>DRINK</button>
                </div>

                <div className="content grid2">
                    {menuItem.map((item)=>(
                        <DishesProduct key={item.id} id={item.id} category={item.category} subcategory={item.sub} cover={item.cover} price= {item.price} rate= {item.rate} title={item.title} />
                    ))}
                </div>
            </div>
       </section>
     </>
   )
 }
 