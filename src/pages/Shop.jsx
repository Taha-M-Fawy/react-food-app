import React from 'react'
import { dishes } from '../components/data/Data'
import '../components/home/dishes/dishes.css'
export default function Shop () {
  return (
    <>
       <section className='dishes'>
                  <div className="scontainer">
                      <div className="content grid2">
                          {dishes.map((item)=>(
                              <DishesProduct key={item.id} id={item.id} category={item.category} subcategory={item.sub} cover={item.cover} price= {item.price} rate= {item.rate} title={item.title} />
                          ))}
                      </div>
                  </div>
             </section>  
    </>
  )
};

export  const  DishesProduct = ({id,rate,cover,subcategory,category,title,price})=>  {
   return (
    <>
        <div className="box product">
            <div className="img">
                <img src={cover} alt="" />
            </div>
            <div className="title flex">
                <h4>{subcategory},{category}</h4>
                {rate.map((icon)=>(
                    <span>{icon}</span>
                ))}
            </div>
            <div className="boxs">
                <div className="">
                    <h3>{title}</h3>
                    <label htmlFor="">PRICE ${price}</label>
                </div>
                <div className="">
                    <button className='addbtn'><i className="fa-solid fa-plus"></i></button>
                </div>
            </div>
        </div>
    </>
   )
 }
