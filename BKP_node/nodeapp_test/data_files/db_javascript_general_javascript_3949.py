==============================
 react-native loading screen  
==============================
import React from 'react'; import { View, ActivityIndicator } from "react-native";  const MyActivityIndicator = () => { 	return (       	<View style={{ flex: 1, justifyContent: "center"}}>       		//size can be "small" or "large" 			<ActivityIndicator size="large" color="#00ff00" />       	</View>     ); }  export default MyActivityIndicator;
  
==============================
3949 at  Tue Oct 12 2021 13:32:51 GMT+0100 (GMT+01:00)
==============================
