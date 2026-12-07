==============================
 react native text input number only  
==============================
keyboardType='numeric'
/\*\*    \* Sample React Native App    \* https://github.com/facebook/react-native    \* @flow    \*/    import React, { Component } from "react";   import { Platform, StyleSheet, View, Button, TextInput, } from "react-native";    export default class App extends Component {      render() {   return (   <View style={styles.container}>    <TextInput             placeholder="Enter Your Mobile Number"             underlineColorAndroid='transparent'             style={styles.TextInputStyle}   **keyboardType={'numeric'}**   />    </View>   );   }   }    const styles = StyleSheet.create({     container: {       flex: 1,       justifyContent: 'center',   },     headerText: {       fontSize: 20,       textAlign: "center",       margin: 10,       fontWeight: "bold"   },   TextInputStyle: {       textAlign: 'center',       height: 40,       borderRadius: 10,       borderWidth: 2,       borderColor: '#009688',       marginBottom: 10   }   }); 
import React, { Component } from 'react'; import { TextInput } from 'react-native';  export default function UselessTextInput() {   const [textInputValue, setTextInputValue] = React.useState('');    return (     <TextInput       style={{      	height: 40,      	borderColor: 'gray',      	borderWidth: 1,     	placeholderTextColor: 'gray',     }}       onChangeText={text => setTextInputValue(text)}       value={textInputValue} 	  placeholder="Insert your text!"     />   ); }
import React, { Component } from 'react'; import { TextInput } from 'react-native';  export default function UselessTextInput() {   const [value, onChangeText] = React.useState('Useless Placeholder');    return (     <TextInput       style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}       onChangeText={text => onChangeText(text)}       value={value}     />   ); }
  
==============================
4052 at  Tue Oct 12 2021 13:33:01 GMT+0100 (GMT+01:00)
==============================
