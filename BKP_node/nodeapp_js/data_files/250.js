250

Mon Oct 04 2021 19:24:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  c# get value from json object  ?

using System;
using Newtonsoft.Json.Linq;
namespace testClient {
    class Program {
        static void Main() {
            var myJsonString = "{report: {Id: "
            aaakkj98898983 "}}";
            var jo = JObject.Parse(myJsonString);
            var id = jo["report"]["Id"].ToString();
            Console.WriteLine(id);
            Console.Read();
        }
    }
}

