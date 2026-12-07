86

Tue Oct 12 2021 10:39:00 GMT+0000 (temps universel coordonné)

 HTML to react

< !DOCTYPE html > < html > < script src = "https://unpkg.com/react@16/umd/react.production.min.js" > < /script>   <script src="https:/ / unpkg.com / react - dom @16 / umd / react - dom.production.min.js "></script>   <script src="
https: //unpkg.com/babel-standalone@6.15.0/babel.min.js"></script>   <body>        <div id="mydiv"></div>      <script type="text/babel">       class Hello extends React.Component {         render() {           return <h1>Hello World!</h1>         }       }        ReactDOM.render(<Hello />, document.getElementById('mydiv'))     </script>   </body> </html>
    $ npm install html - react - parser react react - dom
1) Option One: Online https: //magic.reactjs.net/htmltojsx.htm or https://transform.tools/html-to-jsx  2) Option Two: System (assuming you have npm) npm install html-to-jsx

