==============================
 next link params  
==============================
------------- index.js --------------- import Link from "next/link"  export default function IndexPage() {   return (     <Link       href={{         pathname: "/about",         query: { id: "test" },       }}     >       <a>About page</a>     </Link>   ) }  ------------- about.js ---------------  import { useRouter } from "next/router"  export default function AboutPage() {   const router = useRouter()   const {     query: { id },   } = router   return <div>About us: {id}</div> }
  
==============================
3639 at  Tue Oct 12 2021 13:32:20 GMT+0100 (GMT+01:00)
==============================
