import React, { useState } from 'react'
import { BsAirplane, BsSendArrowUp, BsSendArrowUpFill } from 'react-icons/bs'
import { MdEmail, MdMessage, MdRateReview } from 'react-icons/md'

import './../styles/feedback.scss'
import { FaStar } from 'react-icons/fa'

const FeedBack = ({onSubmit, back}) => {

  const [email , setEmail] = useState(``);
  const [message, setMessage] = useState(``);
  const [rating, setRating] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
          email,
          message,
          rating
        };
        console.log(data);

        onSubmit('thanks');
    }

  return (
    <div className='feedback'>
      
      <div className="feedback-in" data-aos="fade-down">
        <h1><BsAirplane className='plane'/><span>Arik</span></h1>
        <h2>Feedback form</h2>

        <form onSubmit={handleSubmit}>

              <label htmlFor="email"><span>Email Address <MdEmail className='fi' />:</span></label>
              <input name='message' type="email" required placeholder='your.email@example.com' id='email' onChange={e => setEmail(e.target.value)}/>

              <label htmlFor='message'><span>Feedback <MdMessage className='fi' />:</span></label>
              <textarea onChange={e => setMessage(e.target.value)} name="message" id="message" rows={5} cols={5} placeholder='Write your feedback here...' required></textarea>

              <label htmlFor="rate"><span>Rate us:</span></label>

              {
                [1,2,3,4,5].map((num) => (
                  <FaStar onClick={ () => setRating(num)} className={`rate ${num <= rating ? 'rated' : ``}`} key={num}/>
                )) 
              } <br/>

              <button  type='submit'>Sumbit <BsSendArrowUp className='bf'/></button>
              {/* <button onClick={back}>back</button> */}
        </form>
      </div>

    </div>
  )
}

export default FeedBack
