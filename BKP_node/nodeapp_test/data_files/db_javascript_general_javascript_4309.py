==============================
 scoll to top on each route react  
==============================
import { useEffect } from "react"; import { useLocation } from "react-router-dom";  export default function ScrollToTop() {   const { pathname } = useLocation();    useEffect(() => {     window.scrollTo(0, 0);   }, [pathname]);    return null; }   function App() {   return (     <Router>       <ScrollToTop />       <App />     </Router>   ); } 
  
==============================
4309 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
