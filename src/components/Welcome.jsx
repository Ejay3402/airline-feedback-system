import React from 'react';

import './../styles/welcome.scss'
import { BsAirplane } from 'react-icons/bs';

const Welcome = () => {
  return (
    <div className='welcome' data-aos="fade-down">
      <h1>Welcome to <BsAirplane className='plane'/> <span>Arik</span>  Airline</h1>
    </div>
  )
}

export default Welcome
