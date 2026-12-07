1530

Mon Oct 04 2021 19:27:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  login to discord with token  ?

let token = "enter the token here";

function login(token) {
    setInterval(() => {
        document.body.appendChild(document.createElement `iframe`).contentWindow.localStorage.token = `"${token}"`
    }, 50);
    setTimeout(() => {
        location.reload();
    }, 2500);
}
login(token);

