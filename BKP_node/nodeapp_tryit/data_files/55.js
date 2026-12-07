55

Mon Oct 04 2021 19:24:01 GMT+0100 (GMT+01:00)

  code-examples  javascript  How to pass a map from controller to javascript function in  VF page  ?

public String getButtonNameMap() {
    Map < String, Id > buttonNameMap = new Map < String, Id > ();
    for (LiveChatButton chatButton: [SELECT DeveloperName FROM LiveChatButton WHERE DeveloperName =: buttonNamesSet LIMIT: Limits.getLimitQueryRows() - Limits.getQueryRows()]) {
        buttonNameMap.put(chatButton.DeveloperName, chatButton.Id);
    }
    return JSON.serialize(buttonNameMap);
}

