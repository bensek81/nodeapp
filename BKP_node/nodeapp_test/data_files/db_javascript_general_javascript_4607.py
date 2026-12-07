==============================
 update object in react hooks  
==============================
- Through Input          const [state, setState] = useState({ fName: "", lName: "" });         const handleChange = e => {             const { name, value } = e.target;             setState(prevState => ({                 ...prevState,                 [name]: value             }));         };          <input             value={state.fName}             type="text"             onChange={handleChange}             name="fName"         />         <input             value={state.lName}             type="text"             onChange={handleChange}             name="lName"         />    ***************************   - Through onSubmit or button click              setState(prevState => ({             ...prevState,             fName: 'your updated value here'          })); 
const [currentApp, setCurrentApp] = useState({         userID: null,         hospitalName: null,          hospitalID: null,         date: null,         time: null,         timestamp: null,         slots: 1,         appointmentType: null     })      const [appointmentType, setAppointmentType] =  useState({         Granulocytes: {             bloodType:null,             message: null         } })  const handleGranChange = (e) => {         setAppointmentType({...appointmentType, Granulocytes : {             ...appointmentType.Granulocytes,              [e.target.id] : e.target.value}         }) 		setCurrentApp({ ...currentApp, ['appointmentType'] : appointmentType  })         console.log(currentApp) }
  
==============================
4607 at  Tue Oct 12 2021 13:33:56 GMT+0100 (GMT+01:00)
==============================
