 import React from 'react'
import { useDispatch } from 'react-redux'
import { clearCart } from '../../../store/cartSlice';
import StripeCheckout from 'react-stripe-checkout';
 
 export const CheckoutForm = ({total , handlePaymentSuccess}) => {

    const dispatch= useDispatch();

    const handleToken = (tohen)=>{
        handlePaymentSuccess();
        dispatch(clearCart);
    }

   return (
     <>
        <StripeCheckout token={handleToken} stripeKey='please create your account and put here ' 
        amount={total *100} 
        name='Gorkcoder Food Store' 
        email='gorkcoder@gmail.com'
        description='payment test using stripe checkout'
        >
            <button type="button">pay ${total}</button>
        </StripeCheckout>
     </>
   )
 }
 