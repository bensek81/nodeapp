==============================
 react native async storage  
==============================
yarn add @react-native-async-storage/async-storage  import AsyncStorage from '@react-native-async-storage/async-storage'; // store item const storeData = async (value) => {		   try {     await AsyncStorage.setItem('@storage_Key', value)   } catch (e) {     // saving error   } } // get item const getData = async () => {   try {     const value = await AsyncStorage.getItem('@storage_Key')     if(value !== null) {       // value previously stored     }   } catch(e) {     // error reading value   } }
npm i @react-native-community/async-storage
npm install react-native-storage npm install @react-native-community/async-storage 
  
==============================
4003 at  Tue Oct 12 2021 13:32:56 GMT+0100 (GMT+01:00)
==============================
