==============================
 innerWidth react  
==============================
const [width, setWidth]   = useState(window.innerWidth); const [height, setHeight] = useState(window.innerHeight); const updateDimensions = () => {     setWidth(window.innerWidth);     setHeight(window.innerHeight); } useEffect(() => {     window.addEventListener("resize", updateDimensions);     return () => window.removeEventListener("resize", updateDimensions); }, []); 
  
==============================
1951 at  Tue Oct 12 2021 13:29:26 GMT+0100 (GMT+01:00)
==============================
