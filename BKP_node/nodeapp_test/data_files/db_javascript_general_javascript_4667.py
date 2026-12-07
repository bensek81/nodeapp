==============================
 view onpress react native  
==============================
// View does not support on press event, instead, use touchable components // that support this prop // Example: <TouchableOpacity onPress={onPressFunction}> 	<> 		// Elements with onpress event 	</> </TouchableOpacity>
<TouchableOpacity style={{backgroundColor: "red", padding: 20}} onPress={()=> {     console.log('does not work');     }   }>   <Text>X</Text> </TouchableOpacity> 
  
==============================
4667 at  Tue Oct 12 2021 13:34:04 GMT+0100 (GMT+01:00)
==============================
