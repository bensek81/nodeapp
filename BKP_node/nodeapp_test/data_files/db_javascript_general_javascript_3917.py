==============================
 query params in next js  
==============================
Consider the following page: pages/post/[pid].js:  import { useRouter } from 'next/router'  const Post = () => {   const router = useRouter()   const { pid } = router.query    return <p>Post: {pid}</p> }  export default Post  https://stackoverflow.com/questions/43862600/how-can-i-get-query-string-parameters-from-the-url-in-next-js
import { useRouter } from 'next/router'; const { query } = useRouter(); console.log(query.search) // for www.abc.com?search=xyz
  
==============================
3917 at  Tue Oct 12 2021 13:32:48 GMT+0100 (GMT+01:00)
==============================
