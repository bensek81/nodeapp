==============================
 vertically center text react native  
==============================
  headline: {     textAlign: 'center', // <-- the magic     fontWeight: 'bold',     fontSize: 18,     marginTop: 0,     width: 200,     backgroundColor: 'yellow',   }
import React, { Component } from 'react'; import { Platform, StyleSheet, View, Text, } from 'react-native';  export default class App extends Component {    render() {      return (       <View style={styles.container}>         <Text style={styles.headerText}>Welcome to skptricks.com</Text>       </View>     );   } }   const styles = StyleSheet.create({   container: {     flex: 1,     justifyContent: 'center',     alignItems: 'center'   },   headerText: {     fontSize: 20,     textAlign: "center",     margin: 10,     fontWeight: "bold"   },    });
<View style={{flex: 1,textAlign: 'center',alignItems: 'center', textAlignVertical: 'center' }}> 
style={{textAlignVertical: 'top'}} 
<View style={{justifyContent: 'center'}}>    <Text>Vertically Centered Text</Text> </View> 
  
==============================
4663 at  Tue Oct 12 2021 13:34:04 GMT+0100 (GMT+01:00)
==============================
