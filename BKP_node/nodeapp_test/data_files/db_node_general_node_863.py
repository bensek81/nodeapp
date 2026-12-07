==============================
 frameworks  nodejs  print map object nodejs  
==============================
import * as util from "util";

const map: Map<string, string> = new Map();
map.set("test", "test");

const inspected: string = util.inspect(map);

console.log(inspected);
  
==============================
863 at  Thu Oct 14 2021 20:42:02 GMT+0100 (GMT+01:00)
==============================
