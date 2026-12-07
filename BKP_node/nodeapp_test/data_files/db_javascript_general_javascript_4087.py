==============================
 react useeffect async  
==============================
const MyFunctionnalComponent: React.FC = props => {   useEffect(() => {     // Using an IIFE     (async function anyNameFunction() {       await loadContent();     })();   }, []);        return <div></div>; };
const getUsers = async () => {  const users = await axios.get('https://randomuser.me/api/?page=1&results=10&nat=us');  setUsers(users.data.results); };  useEffect(() => {  getUsers(); }, []);
useEffect(() => {   (async function anyNameFunction() {await loadContent();})(); }, []); 
  useEffect(() => {     (async () => {       const products = await api.index()       setFilteredProducts(products)       setProducts(products)     })()   }, [])  
function myApp() {   const [data, setdata] = useState()    useEffect(() => {     async function fetchMyAPI() {       const response = await fetch('api/data')       response = await response.json()       setdata(response)     }      fetchMyAPI()   }, []) }
function Example() {   const [data, dataSet] = useState<any>(null)    useEffect(() => {     async function fetchMyAPI() {       let response = await fetch('api/data')       response = await response.json()       dataSet(response)     }      fetchMyAPI()   }, [])    return <div>{JSON.stringify(data)}</div> }
  
==============================
4087 at  Tue Oct 12 2021 13:33:04 GMT+0100 (GMT+01:00)
==============================
