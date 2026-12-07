==============================
 font weight react native  
==============================
<Text style={styles.bold}>I'm bold!</Text> <Text style={styles.italic}>I'm italic!</Text> <Text style={styles.underline}>I'm underlined!</Text>  const styles = StyleSheet.create({     bold: {fontWeight: 'bold'},     italic: {fontStyle: 'italic'},     underline: {textDecorationLine: 'underline'} }) 
<View     style={{ flexDirection: 'row' }} >     <Text style={{ flexShrink: 1 }}>        Really really long text...    </Text> </View>
  subWarningText: {     color: '#5460C8',     fontWeight: Platform.OS === 'android' ? 'normal' : '400',     fontSize: 14 / fontScale,     marginLeft: scaleWidth(24),     marginRight: scaleWidth(10),     marginBottom: scaleHeight(276),   },
  
==============================
1246 at  Tue Oct 12 2021 13:28:14 GMT+0100 (GMT+01:00)
==============================
