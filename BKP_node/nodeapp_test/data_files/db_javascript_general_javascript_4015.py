==============================
 react native disable warnings  
==============================
console.disableYellowBox = true; //add it anywhere in any page to disable warnings in emulator
console.disableYellowBox = true;
// for RN >= 0.63 // in your entry file (eg. App.tsx)  import { LogBox } from 'react-native'; // ignore warnings that start in a string that matchs any of // the ones in the array LogBox.ignoreLogs(["Require cycle:"])
UPDATE RN V0.63 ABOVE YellowBox is now changed and replace with LogBox  FUNCTIONAL  import React, { useEffect } from 'react'; import { LogBox } from 'react-native';  useEffect(() => {     LogBox.ignoreLogs(['VirtualizedLists should never be nested']); }, [])  CLASS BASED  import React from 'react'; import { LogBox } from 'react-native';  componentDidMount() {     LogBox.ignoreLogs(['VirtualizedLists should never be nested']); }     UPDATE RN V0.63 BELOW FUNCTIONAL  import React, { useEffect } from 'react'; import { YellowBox } from 'react-native';  useEffect(() => {     YellowBox.ignoreWarnings(['VirtualizedLists should never be nested']); }, [])  CLASS BASED  import React from 'react'; import { YellowBox } from 'react-native';  componentDidMount() {     YellowBox.ignoreWarnings(['VirtualizedLists should never be nested']); }
console.disableYellowBox = true; // add this is main component of react native application
  
==============================
4015 at  Tue Oct 12 2021 13:32:57 GMT+0100 (GMT+01:00)
==============================
