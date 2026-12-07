==============================
 react native activity indicator  
==============================
import React from 'react'; import { View, ActivityIndicator } from "react-native";  const MyActivityIndicator = () => { 	return (       	<View style={{ flex: 1, justifyContent: "center"}}>       		//size can be "small" or "large" 			<ActivityIndicator size="large" color="#00ff00" />       	</View>     ); }  export default MyActivityIndicator;
yarn add react-native-loading-spinner-overlay
import { View, ActivityIndicator } from "react-native";  function MyActivityIndicator = () => { 	return (       	<View style={{ flex: 1, justifyContent: "center"}}> 			<ActivityIndicator size="large" color="#00ff00" />       	</View>     ); }  export default MyActivityIndicator;
  
==============================
3999 at  Tue Oct 12 2021 13:32:56 GMT+0100 (GMT+01:00)
==============================
