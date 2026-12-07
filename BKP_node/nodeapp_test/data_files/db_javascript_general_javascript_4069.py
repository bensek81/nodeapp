==============================
 react random number  
==============================
Math.random()  // will return a number between 0 and 1, you can then time it up to get larger numbers. //When using bigger numbers remember to use Math.floor if you want it to be a integer Math.floor(Math.random() * 10) // Will return a integer between 0 and 9 Math.floor(Math.random() * 11) // Will return a integer between 0 and 10  // You can make functions aswell  function randomNum(min, max) { 	return Math.floor(Math.random() * (max - min)) + min; // You can remove the Math.floor if you don't want it to be an integer }
       function Random(props) {         var maxNumber = 45;         var randomNumber = Math.floor((Math.random() * maxNumber) + 1);         return <div>{randomNumber}</div>;       }
int jj = reader.nextInt();
class Button extends React.Component {    constructor(props) {    super(props);    this.state = {    random: 0     }    }      render() {    var min = 1;    var max = 100;    var rand =  min + (Math.random() * (max-min));    handleClick() {     this.setState ({this.state.random + this.rand})    }     return (       <div>        <button value="Click me!" onClick={this.handleClick.bind(this)></button>        </div>       );   React.render(<Button />, document.querySelector('#container'));    } } 
  
==============================
4069 at  Tue Oct 12 2021 13:33:02 GMT+0100 (GMT+01:00)
==============================
