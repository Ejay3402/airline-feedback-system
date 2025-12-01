import React from 'react'

import './../styles/checkin.scss'
import { BsAirplane } from 'react-icons/bs'

const CheckIn = ({ onYes, onNo }) => {
  return (
    <div className='checkin'>

        <div className="checkin-in" data-aos="fade-up">
          <h1><BsAirplane className='plane'/><span>Arik</span></h1>
          <h2>Would you like to submit feedback about Arik Air?</h2>

          <div className="btns">
            <button className='yes' onClick={onYes}>Yes</button>
            <button  className='no' onClick={onNo}>No</button>
          </div>
        </div>

    </div>
  )
}

export default CheckIn
