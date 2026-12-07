==============================
 react native status bar  
==============================
<StatusBar hidden />
<StatusBar animated={true} backgroundColor="#fff"  barStyle="dark-content" />
<View>   <StatusBar backgroundColor="blue" barStyle="light-content" />   <View>     <StatusBar hidden={route.statusBarHidden} />     ...   </View> </View> 
import React from 'react'; import { Text, View } from 'react-native'; import { StatusBar } from 'expo-status-bar';  export default class App extends React.Component {   render() {     return (       <View         style={{           flex: 1,           backgroundColor: '#000',           alignItems: 'center',           justifyContent: 'center',         }}>         <Text style={{ color: '#fff' }}>Notice that the status bar has light text!</Text>         <StatusBar style="light" />       </View>     );   } } 
adding following code to the root view tag of your component => paddingTop:StatusBar.currentHeight 
  
==============================
4050 at  Tue Oct 12 2021 13:33:01 GMT+0100 (GMT+01:00)
==============================
