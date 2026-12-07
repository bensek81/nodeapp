690

Mon Oct 04 2021 19:25:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to assign port in angular  ?

ng serve--port 4401
    "projects": {
        "my-cool-project": {
            ...rest of project config omitted "architect": {
                "serve": {
                    "options": {
                        "port": 1337
                    }
                }
            }
        }
    }

