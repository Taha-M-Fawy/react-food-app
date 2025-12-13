 import React from 'react'
import { useDispatch } from 'react-redux'
import { cartActions } from '../../../store/cartSlice';
 
 export default function  DishesProduct({id,rate,cover,subcategory,category,title,price})  {
    const disptach = useDispatch();

    const addCart = () =>{
        disptach(cartActions.addToCart({id , title , price , cover}));

    }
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
                    <button className='addbtn' onClick={addCart}><i className="fa-solid fa-plus"></i></button>
                </div>
            </div>
        </div>
    </>
   )
 }
 