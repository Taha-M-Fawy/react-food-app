 import React from 'react'
import { useDispatch } from 'react-redux';
import { cartActions } from '../../../store/cartSlice';
 
 export const CartItems = ({id , cover , name, price , quantity, totalPrice }) => {

   const dispatch = useDispatch(); 

    const incCartitems =()=> {
        dispatch(cartActions.addToCart({id , name , price}));
    };
    const desCartitems =()=> {
        dispatch(cartActions.removeFromCart(id));
    };

   return (
     <>

        <div className="cardList" key={id}>
            <div className="cartContent">
                <div className="img">
                    <img src={cover} alt="" />
                    <button className="remove flexCanter"><i className="fa-solid fa-x"></i></button>
                </div>
                <div className="details">
                    <p>{name}</p>
                    <label htmlFor="">Unit Price ${price}</label>

                    <div className="price flexSB">
                        <div className="qyt">
                            <button className='plus' onClick={incCartitems}><i className="fa-solid fa-plus"></i></button>
                            <button className='plus'>{quantity}</button>
                            <button className='plus' onClick={desCartitems}><i className="fa-solid fa-minus"></i></button>
                        </div>
                        <div className="priceTitle">{totalPrice}</div>
                    </div>
                </div>
            </div>
        </div>
     </>
   )
 }
 