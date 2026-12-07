==============================
 reactive localstorage in react  
==============================
 function useStorageWatcher(key) {   const [val, setVal] = useState(localStorage.get(key));    useEffect(() => {     const handler = () => val !== localStorage.get(key) && setVal(localStorage.get(key));     window.addEventListener("storage", handle);     () => window.removeEventListener("storage", handler);   }, []);    useEffect(() => {     setVal(localStorage.get(key));   }, [key]);    return val;  }   
  
==============================
4091 at  Tue Oct 12 2021 13:33:05 GMT+0100 (GMT+01:00)
==============================
