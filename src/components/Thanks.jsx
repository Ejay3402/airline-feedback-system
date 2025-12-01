import React from 'react'

import './../styles/thanks.scss';
import { BsAirplane } from 'react-icons/bs';

const Thanks = () => {
  return (
    <div className='thanks'>
      <div className="thanks-in" data-aos="fade-up">
        <h1><BsAirplane className='plane'/><span>Arik</span></h1>
        <h2>Thank You! 🎉</h2>
        <p>We appreciate you taking the time. Your feedback helps us soar higher!</p>
      </div>
    </div>
  )
}

export default Thanks
