==============================
 elixir file open and parse json  
==============================
defmodule Test do   def get_json(filename) do     with {:ok, body} <- File.read(filename),          {:ok, json} <- Poison.decode(body), do: {:ok, json}   end end 
  
==============================
1095 at  Tue Oct 12 2021 13:27:55 GMT+0100 (GMT+01:00)
==============================
