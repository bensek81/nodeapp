==============================
 "react native" component dynamic children props  
==============================
const the_children = () => (<Text>Hello</Text>) ... <Component children={the_children}></Component> ... export const Component = ({ children }) => {     return (         <View> {!!children && children()} </View>     ); };
  
==============================
4 at  Tue Oct 12 2021 13:25:59 GMT+0100 (GMT+01:00)
==============================
