==============================
 li key attribute  
==============================
//A &ldquo;key&rdquo; is a special string attribute you need  //to include when creating lists of elements.  function NumberList(props) {   const numbers = props.numbers;   const listItems = numbers.map((number) =>     <li key={number.toString()}>      {number}     </li>   );   return (     <ul>{listItems}</ul>   ); }  const numbers = [1, 2, 3, 4, 5]; ReactDOM.render(   <NumberList numbers={numbers} />,   document.getElementById('root') );
  
==============================
3461 at  Tue Oct 12 2021 13:32:01 GMT+0100 (GMT+01:00)
==============================
