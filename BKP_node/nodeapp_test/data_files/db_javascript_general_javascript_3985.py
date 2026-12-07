==============================
 react input number  
==============================
    <input type="text" pattern="[0-9]*"      onInput={this.handleChange.bind(this)} value={this.state.financialGoal} />
// Validation with REGEX const rx_live = /^[+-]?\d*(?:[.,]\d*)?$/;  class TestForm extends React.Component {   constructor() {     super();     this.state = {       depositedAmount: ''     };   }    handleDepositeAmountChange = (evt) => {     if (rx_live.test(evt.target.value))         this.setState({ depositedAmount : evt.target.value });  }      render() {     return (       <form>        <input         type="text"         id="depositedAmount"         maxLength={9}         pattern="[+-]?\d+(?:[.,]\d+)?"         placeholder="Enter amount"         onChange={this.handleDepositeAmountChange}         value={this.state.depositedAmount}        />       </form>     )   } } 
  
==============================
3985 at  Tue Oct 12 2021 13:32:54 GMT+0100 (GMT+01:00)
==============================
