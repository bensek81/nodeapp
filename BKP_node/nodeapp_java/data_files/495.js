495

Mon Oct 04 2021 19:24:53 GMT+0100 (GMT+01:00)

  code-examples  javascript  elixir file open and parse json  ?

defmodule Test do def get_json(filename) do with {
        : ok, body
    } < -File.read(filename), {
        : ok,
        json
    } < -Poison.decode(body), do :{
        : ok,
        json
    }
    end
    end

