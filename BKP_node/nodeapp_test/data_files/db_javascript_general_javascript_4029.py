==============================
 react native italic text  
==============================
<Text style={styles.bold}>I'm bold!</Text> <Text style={styles.italic}>I'm italic!</Text> <Text style={styles.underline}>I'm underlined!</Text>  const styles = StyleSheet.create({     bold: {fontWeight: 'bold'},     italic: {fontStyle: 'italic'},     underline: {textDecorationLine: 'underline'} }) 
<View flex={1}>     <Text style={style}>Example of Italic Text</Text> </View>  const style = StyleSheet.create({     textAlign: 'center',     fontWeight: 'bold'     fontStyle: 'italic'     fontSize: 20, });
  
==============================
4029 at  Tue Oct 12 2021 13:32:59 GMT+0100 (GMT+01:00)
==============================
