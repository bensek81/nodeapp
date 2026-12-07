==============================
 c# json foreach key value  
==============================
var dict = JObject.Parse(@"{""1"":""Name 1"",""2"":""Name 2""}");  var dict = JsonConvert.DeserializeObject<Dictionary<string, string>>(json); foreach(var kv in dict) {     Console.WriteLine(kv.Key + ":" + kv.Value); }
  
==============================
588 at  Tue Oct 12 2021 13:27:02 GMT+0100 (GMT+01:00)
==============================
