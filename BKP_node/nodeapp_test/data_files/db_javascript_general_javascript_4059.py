==============================
 react native view two columns  
==============================
<View style={styles.container}>   <View style={styles.item}>     ...   </View> </View>  const styles = StyleSheet.create({   container: {     flex: 1,     flexDirection: 'row',     flexWrap: 'wrap',     alignItems: 'flex-start' // if you want to fill rows left to right   },   item: {     width: '50%' // is 50% of container width   } })
  
==============================
4059 at  Tue Oct 12 2021 13:33:01 GMT+0100 (GMT+01:00)
==============================
