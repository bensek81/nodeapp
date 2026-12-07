==============================
 object to json string android  
==============================
Gson gson = new Gson(); String json = gson.toJson(myObj);
String json = {"phonetype":"N95","cat":"WP"};  try {      JSONObject obj = new JSONObject(json);      Log.d("My App", obj.toString());  } catch (Throwable t) {     Log.e("My App", "Could not parse malformed JSON: \"" + json + "\""); }
  
==============================
3773 at  Tue Oct 12 2021 13:32:34 GMT+0100 (GMT+01:00)
==============================
