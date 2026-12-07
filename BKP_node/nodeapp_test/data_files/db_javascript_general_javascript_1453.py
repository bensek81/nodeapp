==============================
 go back react native navigation  
==============================
onPress={() => { this.props.navigation.goBack()}}
import * as React from 'react'; import { Button } from 'react-native'; import { useNavigation } from '@react-navigation/native';  function MyBackButton() {   const navigation = useNavigation();    return (     <Button       title="Back"       onPress={() => {         navigation.goBack();       }}     />   ); }
  
==============================
1453 at  Tue Oct 12 2021 13:28:36 GMT+0100 (GMT+01:00)
==============================
