329

Mon Oct 04 2021 19:24:33 GMT+0100 (GMT+01:00)

  code-examples  javascript  com.google.gson.stream.MalformedJsonException: Use JsonReader.setLenient(true) to accept malformed JSON  ?

Gson gson = new GsonBuilder().setLenient().create();
Retrofit retrofit = new Retrofit.Builder().baseUrl(BASE_URL).client(client).addConverterFactory(GsonConverterFactory.create(gson)).build();

