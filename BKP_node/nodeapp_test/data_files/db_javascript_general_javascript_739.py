==============================
 clearinterval in useEffect  
==============================
let intervalID; useEffect(() => {     if (isRunning) {       intervalID = setInterval(() => {         dispatch({ type: "tic-toc" });       }, 1000);     }       return () => clearInterval(intervalID);   }, [isRunning]); 
  
==============================
739 at  Tue Oct 12 2021 13:27:18 GMT+0100 (GMT+01:00)
==============================
