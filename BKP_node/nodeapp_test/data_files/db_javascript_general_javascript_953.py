==============================
 deserialize json to object c#  
==============================
using System.Text.Json;  //Serialize var jsonString = JsonSerializer.Serialize(yourObject);  // Deserialize var obj = JsonSerializer.Deserialize<YourObject>(stringValue);
dynamic json = Newtonsoft.Json.JsonConvert.DeserializeObject(jsonstring);
weatherForecast = JsonSerializer.Deserialize<WeatherForecastWithPOCOs>(jsonString); 
  
==============================
953 at  Tue Oct 12 2021 13:27:41 GMT+0100 (GMT+01:00)
==============================
