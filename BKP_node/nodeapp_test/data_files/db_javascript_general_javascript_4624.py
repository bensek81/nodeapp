==============================
 useEffect with axios react  
==============================
let [ posts, setPosts ] = useState([])   useEffect(() => {     async function getResults() {       const results = await axios('https://jsonplaceholder.typicode.com/posts');       setPosts(results.data)     }     getResults()   },[]) console.log(posts)
  
==============================
4624 at  Tue Oct 12 2021 13:34:00 GMT+0100 (GMT+01:00)
==============================
