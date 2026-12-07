==============================
 componentdidmount hooks  
==============================
For componentDidMount useEffect(() => {   // Your code here }, []);  For componentDidUpdate useEffect(() => {   // Your code here }, [yourDependency]);  For componentWillUnmount useEffect(() => {   // componentWillUnmount   return () => {      // Your code here   } }, [yourDependency]); 
  
==============================
787 at  Tue Oct 12 2021 13:27:23 GMT+0100 (GMT+01:00)
==============================
