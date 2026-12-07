==============================
 react native text area form  
==============================
  <View style={styles.textAreaContainer} >     <TextInput       style={styles.textArea}       underlineColorAndroid="transparent"       placeholder="Type something"       placeholderTextColor="grey"       numberOfLines={10}       multiline={true}     />   </View> ...  const styles = StyleSheet.create({   textAreaContainer: {     borderColor: COLORS.grey20,     borderWidth: 1,     padding: 5   },   textArea: {     height: 150,     justifyContent: "flex-start",     textAlignVertical: 'top'   } })
  
==============================
4051 at  Tue Oct 12 2021 13:33:01 GMT+0100 (GMT+01:00)
==============================
