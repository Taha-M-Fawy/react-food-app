 import React from 'react'
import { BrowserRouter as Router,Switch,Route } from 'react-router-dom'
import Header from '../components/common/header/Header'
import Home from '../components/home/Home'
import '../components/common/header/header.css'
import Footer from '../components/common/footer/Footer'
import  About  from './about/About'
import Shop from './Shop'
import Blog from './Blog'
 export const Pages = () => {
   return (
    <>
    
     <Router>
        <Header/>
        <Switch >
            <Route exact path="/" component={Home}  />
            <Route exact path="/about" component={About}  />
            <Route exact path="/shop" component={Shop}  />
            <Route exact path="/blog" component={Blog}  />
        </Switch>
        <Footer/> 
     </Router>
    </>
   )
 }
 