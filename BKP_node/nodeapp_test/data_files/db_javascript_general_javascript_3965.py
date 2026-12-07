==============================
 react check if focused  
==============================
function Input(props) {   const [hasFocus, setFocus] = useState(false);    return (     <input       {...props}       onFocus={() => setFocus(true)}       onBlur={() => setFocus(false)}     />   ); }
  
==============================
3965 at  Tue Oct 12 2021 13:32:52 GMT+0100 (GMT+01:00)
==============================
