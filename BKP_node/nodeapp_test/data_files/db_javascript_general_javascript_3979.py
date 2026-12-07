==============================
 react hooks with objects  
==============================
- Through Input          const [state, setState] = useState({ fName: "", lName: "" });         const handleChange = e => {             const { name, value } = e.target;             setState(prevState => ({                 ...prevState,                 [name]: value             }));         };          <input             value={state.fName}             type="text"             onChange={handleChange}             name="fName"         />         <input             value={state.lName}             type="text"             onChange={handleChange}             name="lName"         />    ***************************   - Through onSubmit or button click              setState(prevState => ({             ...prevState,             fName: 'your updated value here'          })); 
  
==============================
3979 at  Tue Oct 12 2021 13:32:54 GMT+0100 (GMT+01:00)
==============================
