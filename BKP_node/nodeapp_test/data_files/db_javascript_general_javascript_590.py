==============================
 c# newtonsoft serialize dictionary to json  
==============================
Dictionary<string, int> points = new Dictionary<string, int> {     { "James", 9001 },     { "Jo", 3474 },     { "Jess", 11926 } };  string json = JsonConvert.SerializeObject(points, Formatting.Indented);  Console.WriteLine(json); // { //   "James": 9001, //   "Jo": 3474, //   "Jess": 11926 // }
  
==============================
590 at  Tue Oct 12 2021 13:27:03 GMT+0100 (GMT+01:00)
==============================
