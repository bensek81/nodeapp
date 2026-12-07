==============================
 how to select a random value in a json array LUA  
==============================
local open = io.open("array.json", "r") local string = open:read("a") local array = json.decode(string) open:close() local msg = array[math.random(1, #array)]
  
==============================
1826 at  Tue Oct 12 2021 13:29:12 GMT+0100 (GMT+01:00)
==============================
