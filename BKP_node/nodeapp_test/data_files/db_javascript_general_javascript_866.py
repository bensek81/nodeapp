==============================
 create json string c#  
==============================
        //Create my object         var my_jsondata = new         {             Host = @"sftp.myhost.gr",             UserName = "my_username",             Password = "my_password",             SourceDir = "/export/zip/mypath/",             FileName = "my_file.zip"         };          //Tranform it to Json object         string json_data = JsonConvert.SerializeObject(my_jsondata);          //Print the Json object         Console.WriteLine(json_data);          //Parse the json object         JObject json_object = JObject.Parse(json_data);          //Print the parsed Json object         Console.WriteLine((string)json_object["Host"]);         Console.WriteLine((string)json_object["UserName"]);         Console.WriteLine((string)json_object["Password"]);         Console.WriteLine((string)json_object["SourceDir"]);         Console.WriteLine((string)json_object["FileName"]); 
//open file stream using (StreamWriter file = File.CreateText(@"D:\path.txt")) {      JsonSerializer serializer = new JsonSerializer();      //serialize object directly into file stream      serializer.Serialize(file, _data); }
dynamic ret = new JObject();  ret = new JObject(new JProperty("vendorDetails", new JObject()));  ret.vendorDetails.Add(new JProperty("vendorName", "Vendor Name"));
  
==============================
866 at  Tue Oct 12 2021 13:27:32 GMT+0100 (GMT+01:00)
==============================
