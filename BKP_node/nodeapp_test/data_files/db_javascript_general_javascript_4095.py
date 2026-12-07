==============================
 reactjs change window name  
==============================
import React, { useEffect } from 'react' import ReactDOM from 'react-dom'  const App = () => {   // This effect runs once, after the first render   useEffect(() => {     document.title = "This is a title"   }, [])      return <h1>Hello, World!</h1> };
  
==============================
4095 at  Tue Oct 12 2021 13:33:05 GMT+0100 (GMT+01:00)
==============================
