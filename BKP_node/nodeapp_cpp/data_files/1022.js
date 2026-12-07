1022

Mon Oct 04 2021 19:25:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript falsy values  ?

the number 0 the BigInt 0n the keyword null the keyword undefined the boolean false the number NaN the empty string ""(equivalent to ' or ``)
        // Falsy values: 0 ' undefined null NaN
        // JS Essentials: Falsy Values  false undefined null NaN 0 or +0 or -0 "" or ' or `` (empty string)  // Everything else is truthy
        false //The keyword false. 0			//The Number zero (so, also 0.0, etc., and 0x0). -0			//The Number negative zero (so, also -0.0, etc., and -0x0). 0n, -0n		//The BigInt zero and negative zero (so, also 0x0n/-0x0n). "", ', ``	//Empty string value. null		//the absence of any value. undefined	//the primitive value. NaN			//not a number.  document.all	 //Objects are falsy if and only if they have the [[IsHTMLDDA]] internal slot. //That slot only exists in document.all and cannot be set using JavaScript.
        let a = false
        let b = 0
        let c = -0
        let d = 0n
        let e = '     let f = null     let g = undefined     let h = NaN
        if (true)
            if ({})
                if ([])
                    if (42)
                        if ("0")
                            if ("false")
                                if (new Date())
                                    if (-42)
                                        if (12n)
                                            if (3.14)
                                                if (-3.14)
                                                    if (Infinity)
                                                        if (-Infinity)

