810

Mon Oct 04 2021 19:25:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to remove item from asyncstorage  ?

async removeItemValue(key) {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    } catch (exception) {
        return false;
    }
}

