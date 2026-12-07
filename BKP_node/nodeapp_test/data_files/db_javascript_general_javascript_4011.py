==============================
 react native confirm dialog  
==============================
import {Alert } from "react-native";  Alert.alert(       "Alert Title",       "My Alert Msg",       [         {           text: "Ask me later",           onPress: () => console.log("Ask me later pressed")         },         {           text: "Cancel",           onPress: () => console.log("Cancel Pressed"),           style: "cancel"         },         { text: "OK", onPress: () => console.log("OK Pressed") }       ]     );    
  
==============================
4011 at  Tue Oct 12 2021 13:32:57 GMT+0100 (GMT+01:00)
==============================
