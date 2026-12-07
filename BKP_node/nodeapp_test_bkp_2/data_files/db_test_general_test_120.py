==============================
 "react native" component dynamic children props  
==============================
const the_children = () => (<Text>Hello</Text>) ... <Component children={the_children}></Component> ... export const Component = ({ children }) => {     return (         <View> {!!children && children()} </View>     ); };
  
==============================
120 at  Mon Oct 11 2021 12:22:09 GMT+0100 (GMT+01:00)
==============================
