==============================
 add props to jsx element  
==============================
function AddExtraProps(Component, extraProps) {     return <Component.type {...Component.props} {...extraProps} />; } 
var clonedElementWithMoreProps = React.cloneElement(     this.mainContent,      { anotherMessage: "nice to meet ya!" } ); // now render the new cloned element? //Deep Copy 
  
==============================
352 at  Tue Oct 12 2021 13:26:38 GMT+0100 (GMT+01:00)
==============================
