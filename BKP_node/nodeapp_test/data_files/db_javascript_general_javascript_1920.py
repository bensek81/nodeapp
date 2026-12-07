==============================
 image source react native  
==============================
//Local import (relative path) <Image source={require("./assets/snack-icon.png")} /> //External import (web path) you should specify the width and height <Image source={{uri:"https://picsum.photos/200", width:200,height:200 }}/>
<Image   source={require("relative_path_to_image")}   style={{ width: 100, height: 100 }} />
<Image   source={{ uri: 'app_icon' }}   style={{ width: 40, height: 40 }} /> 
 import React from 'react'; import { View, Image, StyleSheet } from 'react-native';  const styles = StyleSheet.create({   container: {     paddingTop: 50,   },   tinyLogo: {     width: 50,     height: 50,   },   logo: {     width: 66,     height: 58,   }, });  const DisplayAnImage = () => {   return (     <View style={styles.container}>       <Image         style={styles.tinyLogo}         source={require('@expo/snack-static/react-native-logo.png')}       />       <Image         style={styles.tinyLogo}         source={{           uri: 'https://reactnative.dev/img/tiny_logo.png',         }}       />       <Image         style={styles.logo}         source={{           uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',         }}       />     </View>   ); }  export default DisplayAnImage;
// useing require is more secure <Image  	source = {require('C:/Users/Tutorialspoint/Desktop/NativeReactSample/logo.png')}  />
<Image //change imagePath with the real path of your image, for example ./src/image/image.jpg 	source={require("imagePath")}  />
  
==============================
1920 at  Tue Oct 12 2021 13:29:23 GMT+0100 (GMT+01:00)
==============================
