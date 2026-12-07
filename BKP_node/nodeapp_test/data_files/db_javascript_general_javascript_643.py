==============================
 change status bar color ios react native  
==============================
import React from 'react' import { View, Text, StatusBar, LogBox, Platform } from 'react-native' import Routes from './Src/Routes'  const App = () => {   if (Platform.OS == 'ios') {   	  StatusBar.setBarStyle('light-content', true);	//<<--- add this   }   return (     <>       <StatusBar backgroundColor={"#000"} />       <Routes />     </>   ) }  export default App
you can use a header.
  
==============================
643 at  Tue Oct 12 2021 13:27:08 GMT+0100 (GMT+01:00)
==============================
