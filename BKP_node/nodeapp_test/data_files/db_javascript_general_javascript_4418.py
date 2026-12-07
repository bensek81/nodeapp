==============================
 show preview of input image javascript react  
==============================
const React = require('react') class Upload extends React.Component {   constructor(props){     super(props)     this.state = {       file: null     }     this.handleChange = this.handleChange.bind(this)   }   handleChange(event) {     this.setState({       file: URL.createObjectURL(event.target.files[0])     })   }   render() {     return (       <div>         <input type="file" onChange={this.handleChange}/>         <img src={this.state.file}/>       </div>     );   } } module.exports = Upload
  
==============================
4418 at  Tue Oct 12 2021 13:33:38 GMT+0100 (GMT+01:00)
==============================
