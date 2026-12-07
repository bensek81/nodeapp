==============================
 add bootstrap to react  
==============================
//1.run following commnad in cmd: npm install bootstrap --save //you can now use bootstrap component. example: import { Button } from 'react-bootstrap';  //2.or  add this to index.js: <link   rel="stylesheet"   href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css"   integrity="sha384-B0vP5xmATw1+K9KRQjQERJvTumQW0nPEzvF6L/Z6nronJ3oUOFUFpCjEUQouq2+l"   crossorigin="anonymous" />
1.run command in cmd npm install react-bootstrap bootstrap  2.after install add this to index.js import 'bootstrap/dist/css/bootstrap.min.css';  //You may want to add individual components like 'Navbar',  // or 'Button' rather than the entire library. 3. add this, or similar to the js files that would be using the individual components import {Navbar, Nav, Button} from 'react-bootstrap';
# with npm npm install react-bootstrap bootstrap  #with yarn yarn add react-bootstrap bootstrap
{/* The following line can be included in your src/index.js or App.js file*/}  import 'bootstrap/dist/css/bootstrap.min.css';
npm install react-bootstrap bootstrap
npm install bootstrap --save // Inside of your command line  import 'bootstrap/dist/css/bootstrap.min.css'; // Inside of your index.js
  
==============================
330 at  Tue Oct 12 2021 13:26:35 GMT+0100 (GMT+01:00)
==============================
