==============================
 put two buttons in a row in react native  
==============================
render() {   return (     <View style={styles.container}>       <View style={styles.button} />       <View style={styles.button} />     </View>   ); }  const styles = StyleSheet.create({   container: {     flex: 1,     flexDirection: 'row',     justifyContent: 'space-between'   },   button: {     backgroundColor: 'green',     width: '40%',     height: 40   } });
  
==============================
3902 at  Tue Oct 12 2021 13:32:46 GMT+0100 (GMT+01:00)
==============================
