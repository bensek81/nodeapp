==============================
 usestate in object  
==============================
- Through Input          const [state, setState] = useState({ fName: "", lName: "" });         const handleChange = e => {             const { name, value } = e.target;             setState(prevState => ({                 ...prevState,                 [name]: value             }));         };          <input             value={state.fName}             type="text"             onChange={handleChange}             name="fName"         />         <input             value={state.lName}             type="text"             onChange={handleChange}             name="lName"         />    ***************************   - Through onSubmit or button click              setState(prevState => ({             ...prevState,             fName: 'your updated value here'          })); 
const [prevState, setState] = React.useState([]);  setState(prevState => [...prevState, 'somedata'] );
  
==============================
4641 at  Tue Oct 12 2021 13:34:02 GMT+0100 (GMT+01:00)
==============================
