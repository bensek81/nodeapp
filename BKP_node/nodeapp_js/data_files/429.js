429

Mon Oct 04 2021 19:24:44 GMT+0100 (GMT+01:00)

  code-examples  javascript  deserialize json to object c#  ?

using System.Text.Json; //Serialize var jsonString = JsonSerializer.Serialize(yourObject);  // Deserialize var obj = JsonSerializer.Deserialize<YourObject>(stringValue);
dynamic json = Newtonsoft.Json.JsonConvert.DeserializeObject(jsonstring);
weatherForecast = JsonSerializer.Deserialize < WeatherForecastWithPOCOs > (jsonString);

