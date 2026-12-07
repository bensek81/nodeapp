==============================
 react native activityindicator  
==============================
import React from 'react'; import { View, ActivityIndicator } from "react-native";  const MyActivityIndicator = () => { 	return (       	<View style={{ flex: 1, justifyContent: "center"}}>       		//size can be "small" or "large" 			<ActivityIndicator size="large" color="#00ff00" />       	</View>     ); }  export default MyActivityIndicator;
import { View, ActivityIndicator } from "react-native";  function MyActivityIndicator = () => { 	return (       	<View style={{ flex: 1, justifyContent: "center"}}>       		//size can be "small" or "large" 			<ActivityIndicator size="large" color="#00ff00" />       	</View>     ); }  export default MyActivityIndicator;
  
==============================
4000 at  Tue Oct 12 2021 13:32:56 GMT+0100 (GMT+01:00)
==============================
