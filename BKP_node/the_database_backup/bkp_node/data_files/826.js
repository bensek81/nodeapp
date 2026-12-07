826

Mon Oct 04 2021 19:25:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to set an attribute to ignore null value json c#  ?

[JsonProperty(NullValueHandling = NullValueHandling.Ignore)] // or [JsonProperty("property_name", NullValueHandling=NullValueHandling.Ignore)]  // or for all properties in a class [JsonObject(ItemNullValueHandling = NullValueHandling.Ignore)]

