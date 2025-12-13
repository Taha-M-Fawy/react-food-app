import React, { useState } from 'react'
import { navList } from '../../data/Data'
import { Link } from 'react-router-dom'
import './header.css'
import { Card } from './Card';


export default function Header() {
    const [show , setShow] = useState(false);
    window.addEventListener("scroll",()=>{
        const header= document.querySelector(".header");
        header.classList.toggle("active",window.scrollY>100 )
    })
  return (
    <>
        <header className='header'>
            <div className="container paddingTB flexSB">
                <div className="loge">
                    <img src="./images/logo.png" alt="loge" />
                </div>
                <div className="nav utext">
                    <ul className={show ? "mobile-nav" : "flexSB"}>
                        {navList.map((nav,index) =>(
                            <li key={index} className='mlr'>
                                <Link to={nav.path}>{nav.text}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="search flexSB">
                    <input type="text" placeholder='search Keywords' />
                    <i className='fa fa-search'></i>
                </div>
                <div className="shop flexSB">
                    <Card/>
                    <div className="cart">
                        <i className='fa fa-heart icon'></i>
                        <span>0</span>
                    </div>
                </div>
                <div className="toggle" onClick={()=>setShow (!show)}>
                    <button>{show? <i className='fa fa-times icon'></i> : <i className='fa fa-bars icon'></i> }</button>
                </div>
            </div>
        </header>
    </>
  )
}
