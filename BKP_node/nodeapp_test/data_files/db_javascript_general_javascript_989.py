==============================
 disable server side rendering next.js  
==============================
import dynamic from 'next/dynamic'  const DynamicComponentWithNoSSR = dynamic(() => import('../components/List'), {   ssr: false })  export default () => <DynamicComponentWithNoSSR />  
  
==============================
989 at  Tue Oct 12 2021 13:27:44 GMT+0100 (GMT+01:00)
==============================
