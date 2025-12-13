 import React from 'react'
import '../components/home/blog/blog.css'
import { Link } from 'react-router-dom/cjs/react-router-dom.min'
import { blog } from '../components/data/Data'
 
 export default function Blog () {
   return (
    <>
        <section className='blog'>
            <div className="scontainer">
                <div className="content grid2">
                    {blog.map((val,index)=>(
                        <div className="box" key={index}>
                            <div className="text">
                                <span>{val.date}</span>
                                <h3>{val.name}</h3>
                                </div>
                                <div className="image">
                                    <img src={val.cover} alt="" />
                                </div>
                                <Link to="/"><i className="fa fa-long-arrow-alt-right"></i> READ MORE</Link>    
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </>
   )
 }
 