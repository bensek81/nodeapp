906

Mon Oct 04 2021 19:25:39 GMT+0100 (GMT+01:00)

  code-examples  javascript  ip address pattern regex javascript  ?

function ValidateIPaddress(ipaddress) {
    if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(myForm.emailAddr.value)) {
        return (true)
    }
    alert("You have entered an invalid IP address!") return (false)
}

