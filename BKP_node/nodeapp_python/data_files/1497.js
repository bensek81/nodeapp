1497

Mon Oct 04 2021 19:27:11 GMT+0100 (GMT+01:00)

  code-examples  javascript  json enum string  ?

using Newtonsoft.Json;
using Newtonsoft.Json.Converters;
[JsonConverter(typeof(StringEnumConverter))] public Gender Gender {
    get;
    set;
}

