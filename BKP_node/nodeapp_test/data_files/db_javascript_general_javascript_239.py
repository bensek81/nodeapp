==============================
 React setup for handling UI.  
==============================
$ npm install onsenui react-onsenui --save 
<!DOCTYPE html> <html lang="en"> <head>   <meta charset="utf-8" />   <link rel="stylesheet" href="css/onsenui.css">   <link rel="stylesheet" href="css/onsen-css-components.css">   <script src="react.js"></script>   <script src="react-dom.js"></script>   <script src="onsenui.js"></script>   <script src="react-onsenui.js"></script>   <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-core/6.1.19/browser.min.js"></script> </head>  <body>   <div id="app"></div>    <script type="text/babel">     var App = React.createClass({       handleClick: function() {         ons.notification.alert('Hello world!');       },        render: function() {         return (           <Ons.Page>             <Ons.Button onClick={this.handleClick}>Tap me!</Ons.Button>           </Ons.Page>         );       }     });     ReactDOM.render(<App />, document.getElementById('app'));   </script> </body> </html> 
  
==============================
239 at  Tue Oct 12 2021 13:26:25 GMT+0100 (GMT+01:00)
==============================
