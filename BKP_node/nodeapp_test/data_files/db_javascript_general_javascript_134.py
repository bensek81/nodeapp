==============================
 How to pass a map from controller to javascript function in  VF page  
==============================
public String getButtonNameMap() {   Map<String, Id> buttonNameMap = new Map<String, Id>();   for(LiveChatButton chatButton:[SELECT DeveloperName FROM LiveChatButton WHERE DeveloperName =:buttonNamesSet LIMIT :Limits.getLimitQueryRows() - Limits.getQueryRows()] ) {     buttonNameMap.put(chatButton.DeveloperName,chatButton.Id);     }    return JSON.serialize(buttonNameMap); }
  
==============================
134 at  Tue Oct 12 2021 13:26:14 GMT+0100 (GMT+01:00)
==============================
