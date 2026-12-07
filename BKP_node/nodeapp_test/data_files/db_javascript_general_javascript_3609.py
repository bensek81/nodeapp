==============================
 multiline textinput in react native  
==============================
<TextInput             style={styles.postInput}             onChangeText={text=> setInput({...input, body:text})}             multiline={true}             numberOfLines={3}             placeholder="Write On the Wall"             underlineColorAndroid='transparent'             require={true} />                const styles = StyleSheet.create({                     postInput: {       fontSize: 24,       borderColor:'#42435b',       borderWidth:1,       margin:10,       fontFamily: "Outrun future"       }})
Style prop: (React native TextInput) textAlignVertical: 'top';
  
==============================
3609 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
