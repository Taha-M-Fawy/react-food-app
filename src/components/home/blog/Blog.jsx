import React from 'react'
import './blog.css'
import Heading from '../../common/Heading'
import { blog } from '../../data/Data'
import { Link } from 'react-router-dom'

export default function Blog () {
  return (
    <>
    <section className='blog'>
        <div className="scontainer">
            <Heading subtitle="Recent Article" title="LATEST NEWS & BLOG"/>

            <div className="content grid2">
                {blog.slice(0,3).map((val,index)=>(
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
