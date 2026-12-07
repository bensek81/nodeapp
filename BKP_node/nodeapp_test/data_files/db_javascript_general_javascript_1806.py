==============================
 how to remove item from asyncstorage  
==============================
async removeItemValue(key) {     try {         await AsyncStorage.removeItem(key);         return true;     }     catch(exception) {         return false;     } }
  
==============================
1806 at  Tue Oct 12 2021 13:29:10 GMT+0100 (GMT+01:00)
==============================
