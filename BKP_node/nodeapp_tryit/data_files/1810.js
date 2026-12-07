1810

Mon Oct 04 2021 19:27:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  reading a json file in c#  ?

JObject o1 = JObject.Parse(File.ReadAllText(@ "c:videogames.json")); // read JSON directly from a file using (StreamReader file = File.OpenText(@"c:videogames.json")) using (JsonTextReader reader = new JsonTextReader(file)) {     JObject o2 = (JObject)JToken.ReadFrom(reader); }

