95

Mon Oct 04 2021 19:24:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  Replacing If Else Chains with Switch  ?

function chainToSwitch(val) {
    var answer = "";
    if (val === "bob") {
        answer = "Marley";
    } else if (val === 42) {
        answer = "The Answer";
    } else if (val === 1) {
        answer = "There is no #1";
    } // and now with switch   switch(val){     case "bob":       answer = "Marley";       break;     case 42:       answer = "The Answer";       break;     case 1:       answer = "There is no #1";       break;   }    return answer; }
    function chainToSwitch(val) {
        var answer = "";
        switch (val) {
            case "bob":
                answer = "Marley";
                break;
            case 42:
                answer = "The Answer";
                break;
            case 1:
                answer = "There is no #1";
                break;
            case 99:
                answer = "Missed me by this much!";
                break;
            case "John":
                answer = "";
                break;
            case 156:
                answer = "";
                break;
            default:
                answer = "Ate Nine";
        }
        return answer;
    }
    chainToSwitch(7);

