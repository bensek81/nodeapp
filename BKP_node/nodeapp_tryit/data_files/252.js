252

Mon Oct 04 2021 19:24:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  c# json foreach key value  ?

var dict = JObject.Parse(@ "{"
    "1"
    ":"
    "Name 1"
    ","
    "2"
    ":"
    "Name 2"
    "}");
var dict = JsonConvert.DeserializeObject < Dictionary < string,
    string >> (json);
foreach(var kv in dict) {
    Console.WriteLine(kv.Key + ":" + kv.Value);
}

