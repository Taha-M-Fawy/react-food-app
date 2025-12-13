import React from 'react'
import Header from '../common/header/Header'
import Hero from './hero/Hero';
import  Menu  from './menu/Menu';
import Offer from './offer/Offer';
import Dishes from './dishes/Dishes';
import Discount from './discount/Discount';
import Download from './download/Download';
import Team from './team/Team';
import Customer from './customer/Customer';
import Blog from './blog/Blog';

function Home() {
  return (
   <>
    <Hero/>
    <Menu/>
    <Offer/>
    <Dishes/>
    <Discount/>
    <Download/>
    <Team/>
    <Customer/>
    <Blog/>
   </>
  )
}

export default Home;