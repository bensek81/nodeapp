==============================
 Platform react native  
==============================
import {Platform} from 'react-native';     st styles = StyleSheet.create({       container: {         flex: 1,         ...Platform.select({           ios: {             backgroundColor: 'red',           },           android: {             backgroundColor: 'blue',           },         }),       },     });   //OR import {Platform, StyleSheet} from 'react-native';  const styles = StyleSheet.create({   height: Platform.OS === 'ios' ? 200 : 100, });
import { Platform, StyleSheet } from 'react-native';  const styles = StyleSheet.create({   container: {     flex: 1,     ...Platform.select({       ios: {         backgroundColor: 'red'       },       android: {         backgroundColor: 'green'       },       default: {         // other platforms, web for example         backgroundColor: 'blue'       }     })   } }); 
  const design = Platform.select({     android: {       header: true     },     ios: { 	  header: false     },   });
npx react-native init AwesomeProject 
React Native is an open-source mobile application framework created by Facebook.  It is used to develop applications for Android, iOS, Web and UWP by enabling developers to use React along with native platform capabilities. 
fijboibjfbiobjtohbrjhojtrhpotjhofthjtrho
  
==============================
230 at  Tue Oct 12 2021 13:26:24 GMT+0100 (GMT+01:00)
==============================
