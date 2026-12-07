==============================
 json enum string  
==============================
using Newtonsoft.Json; using Newtonsoft.Json.Converters;  [JsonConverter(typeof(StringEnumConverter))] public Gender Gender { get; set; }
  
==============================
3424 at  Tue Oct 12 2021 13:31:55 GMT+0100 (GMT+01:00)
==============================
