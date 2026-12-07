1793

Mon Oct 04 2021 19:27:53 GMT+0100 (GMT+01:00)

  code-examples  javascript  react responsive screen size  ?

const MyComponent = () => { // Declare a new state variable with the "useState" Hook   const [width, setWidth] = React.useState(window.innerWidth);   const breakpoint = 620;    React.useEffect(() => {     /* Inside of a "useEffect" hook add an event listener that updates        the "width" state variable when the window size changes */     window.addEventListener("resize", () => setWidth(window.innerWidth));      /* passing an empty array as the dependencies of the effect will cause this        effect to only run when the component mounts, and not each time it updates.        We only want the listener to be added once */   }, []);    return width < breakpoint ? <MobileComponent /> : <DesktopComponent />; }

