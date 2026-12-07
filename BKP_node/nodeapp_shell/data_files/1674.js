1674

Mon Oct 04 2021 19:27:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  object to json string android  ?

Gson gson = new Gson();
String json = gson.toJson(myObj);
String json = {
    "phonetype": "N95",
    "cat": "WP"
};
try {
    JSONObject obj = new JSONObject(json);
    Log.d("My App", obj.toString());
} catch (Throwable t) {
    Log.e("My App", "Could not parse malformed JSON: "
        " + json + "
        "");
}

