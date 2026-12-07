822

Mon Oct 04 2021 19:25:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to select a random value in a json array LUA  ?

local open = io.open("array.json", "r") local string = open: read("a") local array = json.decode(string) open: close() local msg = array[math.random(1, #array)]

