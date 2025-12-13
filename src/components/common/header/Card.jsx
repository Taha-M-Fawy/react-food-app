import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { CartItems } from './CartItems';
import { CheckoutForm } from './CheckoutForm';

export const Card = () => {
    const [cartOpen , setCartOpen] = useState(false);

    const closeCart = ()=> {
        setCartOpen(null);  
    };

    const quantity = useSelector((state)=> state.cart.totalQuantity);
    const cartItems = useSelector((state)=> state.cart.itemList);

    const handlePaymentSuccess= () =>{};
    let total= 0;

    const itemlists = useSelector((state)=> state.cart.itemList);
    itemlists.forEach((item) => {
        total +=item.totalPrice;
    });
  return (
    <>
        <div className="cart" onClick={()=>setCartOpen(!cartOpen)}>
            <i className='fa fa-bag-shopping icon'></i>
            <span>{quantity}</span>

        </div>
        
            <div  className={cartOpen? "overlay" : "nonoverlay"}></div>

            <div  className={cartOpen? "cartItem" : "cardhide"}>
                <div className="flexSB">
                    <h2>Shopping cart</h2>
                <button onClick={closeCart} className="closebtn"><i className="fa-solid fa-x"></i></button>
                </div>
                
                {cartItems.map((item) =>(

                <CartItems id={item.id} cover ={item.cover} name ={item.name} price ={item.price} quantity ={item.quantity} totalPrice ={item.totalPrice}/>
                ))}

                <div className="checkOut">
                    <CheckoutForm total= {total} handlePaymentSuccess = {handlePaymentSuccess}/> 
                </div>
            </div>
         
    </>
  )
}
