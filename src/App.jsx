import { useEffect, useState } from "react";
import FeedBackApp from "./components/FeedBackApp";
import Welcome from "./components/Welcome";

import AOS from 'aos';
import "aos/dist/aos.css"

import './styles/reset.scss'

const App = () => {

  useEffect( () => {
    AOS.init({
    duration: 1200, // animation duration in ms
    offset: 110, // trigger point from top
    once: false, // animation runs only once
  });
}, []);

  const DelayPage = () => {
      const [page, setPage] = useState(<Welcome />);

      useEffect(() => {
        const timer = setTimeout(() => setPage(<FeedBackApp />), 5000);

        return () => clearTimeout(timer);
      },[])

      return (
        <>
          {page}
        </>
      )
  }

  return (
    <>
      <DelayPage />
    </>
  )
}

export default App;