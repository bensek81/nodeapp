==============================
 how to set an attribute to ignore null value json c#  
==============================
[JsonProperty(NullValueHandling=NullValueHandling.Ignore)] // or [JsonProperty("property_name", NullValueHandling=NullValueHandling.Ignore)]  // or for all properties in a class [JsonObject(ItemNullValueHandling = NullValueHandling.Ignore)]
  
==============================
1832 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
