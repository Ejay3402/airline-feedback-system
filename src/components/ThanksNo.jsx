import React from 'react'

import  './../styles/thanksNo.scss'
import { BsAirplane } from 'react-icons/bs'

const ThanksNo = () => {
  return (
    <div className='thanksNo'>

        <div className="thanksNo-in" data-aos="fade-down">
            <h1><BsAirplane className='plane'/><span>Arik</span></h1>
                    <h2>Thank You! 🎉 for your time</h2>
        </div>
      
    </div>
  )
}

export default ThanksNo
