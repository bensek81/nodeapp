648

Mon Oct 04 2021 19:25:10 GMT+0100 (GMT+01:00)

  code-examples  javascript  google colab clicker  ?

function ConnectButton() {
    console.log("Connect pushed");
    document.querySelector("#top-toolbar > colab-connect-button").shadowRoot.querySelector("#connect").click()
}
colabClicker = setInterval(ConnectButton, 60000); // by assigning setInterval return to variable you can easily stop clicker anytime // clearInterval(colabClicker)

function ConnectButton() {
    console.log("Connect pushed");
    document.querySelector("#top-toolbar > colab-connect-button").shadowRoot.querySelector("#connect").click()
}
colabClicker = setInterval(ConnectButton, 60000); // by assigning setInterval return to variable you can easily stop clicker anytime // clearInterval(colabClicker)

