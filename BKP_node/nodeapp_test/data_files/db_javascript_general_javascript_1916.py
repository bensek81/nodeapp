==============================
 iframe in react native  
==============================
import { WebView } from 'react-native-webview'; <WebView    source={{html: '<iframe width="100%" height="50%" src="https://www.youtube.com/embed/cqyziA30whE" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>'}}    style={{marginTop: 20}} /> 
import React from 'react'; import {View} from 'react-native'; import YoutubePlayer from 'react-native-youtube-iframe';  const App = () => {    return (     <View>       <YoutubePlayer         height={300}         play={true}         videoId={'84WIaK3bl_s'}       />     </View>   ); };
  
==============================
1916 at  Tue Oct 12 2021 13:29:22 GMT+0100 (GMT+01:00)
==============================
