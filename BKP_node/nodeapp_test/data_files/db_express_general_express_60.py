==============================
express  express check if object is empty  
==============================
if(Object.keys(obj).length === 0) {

}//when this.state.errors object is empty 
if (Object.keys(this.state.errors).length == 0) {
  this.props.updateUser(user);
  this.props.navigation.goBack();
}  
==============================
60 at  Fri Oct 22 2021 12:15:59 GMT+0100 (GMT+01:00)
==============================
