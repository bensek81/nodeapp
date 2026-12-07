==============================
 linking in react native  
==============================
Make sure to import! import React from 'react'; import { Image, View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';   <TouchableOpacity         onPress={() =>           Linking.openURL(             'https://www.cbc.ca/news/world/coronavirus-covid19-canada-world-march9-2021-1.5941963'           )         }>         <Text>open cbc</Text> </TouchableOpacity>
import {Linking} from 'react-native' Linking.openURL(`tel:${phoneNumber}`) 
  
==============================
3467 at  Tue Oct 12 2021 13:32:02 GMT+0100 (GMT+01:00)
==============================
