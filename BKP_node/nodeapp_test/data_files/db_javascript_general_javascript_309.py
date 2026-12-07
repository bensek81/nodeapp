==============================
  document  
==============================
import Document, { Html, Head, Main, NextScript } from 'next/document'  class MyDocument extends Document {   static async getInitialProps(ctx) {     const initialProps = await Document.getInitialProps(ctx)     return { ...initialProps }   }    render() {     return (       <Html>         <Head />         <body>           <Main />           <NextScript />         </body>       </Html>     )   } }  export default MyDocument  by instagram : @siddheshkukade
  
==============================
309 at  Tue Oct 12 2021 13:26:33 GMT+0100 (GMT+01:00)
==============================
