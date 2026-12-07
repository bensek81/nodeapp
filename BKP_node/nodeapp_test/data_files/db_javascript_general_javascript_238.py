==============================
 React edit text on doubleclick  
==============================
//https://flaviocopes.com/react-edit-doubleclick/  const [toggle, setToggle] = useState(true) const [name, setName] = useState('test')  ...  toggle ? (   <p     onDoubleClick={() => {       setToggle(false)     }}   >{name}</p> ) : (   <input     type='text'     value={project.status}   /> )}  <input   type="text"   value={name}   onChange={(event) => {     setName(name)   }}   onKeyDown={(event) => {     if (event.key === 'Enter' || event.key === 'Escape') {       setToggle(true)       event.preventDefault()       event.stopPropagation()     }   }} />
__code-examples__javascript__React_edit_text_on_doubleclick__?
//https://flaviocopes.com/react-edit-doubleclick/  const [toggle, setToggle] = useState(true) const [name, setName] = useState('test')  ...  toggle ? (   <p     onDoubleClick={() => {       setToggle(false)     }}   >{name}</p> ) : (   <input     type='text'     value={project.status}   /> )}  <input   type="text"   value={name}   onChange={(event) => {     setName(name)   }}   onKeyDown={(event) => {     if (event.key === 'Enter' || event.key === 'Escape') {       setToggle(true)       event.preventDefault()       event.stopPropagation()     }   }} />
  
==============================
238 at  Tue Oct 12 2021 13:26:25 GMT+0100 (GMT+01:00)
==============================
