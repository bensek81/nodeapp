==============================
 build json object in java  
==============================
String jsonString = new JSONObject()                   .put("JSON1", "Hello World!")                   .put("JSON2", "Hello my World!")                   .put("JSON3", new JSONObject().put("key1", "value1"))                   .toString();  System.out.println(jsonString); 
String json = Json.createObjectBuilder()             .add("key1", "value1")             .add("key2", "value2")             .build()             .toString(); 
  
==============================
579 at  Tue Oct 12 2021 13:27:01 GMT+0100 (GMT+01:00)
==============================
