==============================
 com.google.gson.stream.MalformedJsonException: Use JsonReader.setLenient(true) to accept malformed JSON  
==============================
Gson gson = new GsonBuilder()         .setLenient()         .create();  Retrofit retrofit = new Retrofit.Builder()         .baseUrl(BASE_URL)         .client(client)         .addConverterFactory(GsonConverterFactory.create(gson))         .build();
  
==============================
766 at  Tue Oct 12 2021 13:27:21 GMT+0100 (GMT+01:00)
==============================
