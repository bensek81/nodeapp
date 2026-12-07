134

Tue Oct 12 2021 12:26:14 GMT+0000 (temps universel coordonné)

 How to pass a map from controller to javascript function in  VF page

public String getButtonNameMap() {
    Map < String, Id > buttonNameMap = new Map < String, Id > ();
    for (LiveChatButton chatButton: [SELECT DeveloperName FROM LiveChatButton WHERE DeveloperName =: buttonNamesSet LIMIT: Limits.getLimitQueryRows() - Limits.getQueryRows()]) {
        buttonNameMap.put(chatButton.DeveloperName, chatButton.Id);
    }
    return JSON.serialize(buttonNameMap);
}

