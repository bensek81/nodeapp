==============================
 react localstorage  
==============================
// setter localStorage.setItem('myData', data); // getter localStorage.getItem('myData'); // remove localStorage.removeItem('myData'); // remove all localStorage.clear();
const useLocalStorage = (keyName, defaultValue) => {   const [storedValue, setStoredValue] = React.useState(() => {     try {       const value = window.localStorage.getItem(keyName);        if (value) {         return JSON.parse(value);       } else {         window.localStorage.setItem(keyName, JSON.stringify(defaultValue));         return defaultValue;       }     } catch (err) {       return defaultValue;     }   });    const setValue = newValue => {     try {       window.localStorage.setItem(keyName, JSON.stringify(newValue));     } catch (err) {}     setStoredValue(newValue);   };    return [storedValue, setValue]; };  Example const MyApp = () => {   const [name, setName] = useLocalStorage('name', 'John');    return <input value={name} onChange={e => setName(e.target.value)} />; };  ReactDOM.render(<MyApp />, document.getElementById('root'));
  
==============================
3993 at  Tue Oct 12 2021 13:32:55 GMT+0100 (GMT+01:00)
==============================
