==============================
 How to pass a map from controller to javascript function in  VF page  
==============================
public String getButtonNameMap() {   Map<String, Id> buttonNameMap = new Map<String, Id>();   for(LiveChatButton chatButton:[SELECT DeveloperName FROM LiveChatButton WHERE DeveloperName =:buttonNamesSet LIMIT :Limits.getLimitQueryRows() - Limits.getQueryRows()] ) {     buttonNameMap.put(chatButton.DeveloperName,chatButton.Id);     }    return JSON.serialize(buttonNameMap); }
  
==============================
250 at  Mon Oct 11 2021 12:22:23 GMT+0100 (GMT+01:00)
==============================
