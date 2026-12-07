==============================
 next js disable ssr  
==============================
import dynamic from 'next/dynamic'  const DynamicComponentWithNoSSR = dynamic(() => import('../components/List'), {   ssr: false })  export default () => <DynamicComponentWithNoSSR />  
  
==============================
3634 at  Tue Oct 12 2021 13:32:20 GMT+0100 (GMT+01:00)
==============================
