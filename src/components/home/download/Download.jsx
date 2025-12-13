 import React from 'react'
 import './download.css'
import Heading from '../../common/Heading'
 export default function Download ()  {
   return (
    <>
        <div className="download">
            <div className="scontainer flexSB">
                <div className="left row">
                    <div className="img">
                        <img src="../images/cta_app.png" alt="" />
                    </div>
                </div>
                <div className="row">
                    <Heading subtitle="Download App" title="BEST APP FOR FOOD DELIVERY"/>

                    <div className="images flex">
                        <img src="../images/d1.png" alt="" />
                        <img src="../images/d2.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    </>
   )
 }
 