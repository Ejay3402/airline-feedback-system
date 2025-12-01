import React, { useState } from 'react'
import CheckIn from './CheckIn'
import FeedBack from './FeedBack';
import Thanks from './Thanks';
import ThanksNo from './ThanksNo';

const FeedBackApp = () => {

    const [ screen, setScreen ] = useState(`start`) // start | form | thanks | thanksNo

    const handleYes = () => setScreen(`form`);
    const back = () => setScreen(`start`);

    const handleNo = () => {
      setScreen(`thanks`);

      //this reset the form 
      setTimeout(() => setScreen(`start`), 5000);
    };

    const handleSubmits = () => {
      setScreen(`thanks`);

      //this reset the form 
      setTimeout(() => setScreen(`start`), 5000);
    };

    const thanksNo = () => {
      setScreen(`thanksNo`);

      //this reset the form 
      setTimeout(() => setScreen(`start`), 5000);
    };



  return (
    <>
      {screen === `start` && <CheckIn onYes={handleYes} onNo={thanksNo}/>}
      {screen === `form` && <FeedBack onSubmit={handleSubmits} back={back}/>}
      {screen === `thanks` && <Thanks />}
      {screen === `thanksNo` && <ThanksNo />}

    </>
  )
}

export default FeedBackApp
