==============================
 react background image  
==============================
import React from 'react'; import car from './images/car.png' function App() {   return (     <div  styles={{ backgroundImage:`url(${car})` }}>      <h1>This is red car</h1>     </div>   ); }  export default App;
style={{     backgroundImage: "url(" + "https://images.pexels.com/photos/34153/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=350" + ")",   backgroundPosition: 'center',   backgroundSize: 'cover',   backgroundRepeat: 'no-repeat' }}
in your css   .background {   background-image: url('./Images/img.png') }
style={{backgroundImage: `url(${pencil})`}}
  
==============================
3963 at  Tue Oct 12 2021 13:32:52 GMT+0100 (GMT+01:00)
==============================
