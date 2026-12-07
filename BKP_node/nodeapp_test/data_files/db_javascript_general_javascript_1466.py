==============================
 google colab clicker  
==============================
function ConnectButton(){     console.log("Connect pushed");      document.querySelector("#top-toolbar > colab-connect-button").shadowRoot.querySelector("#connect").click()  }  colabClicker = setInterval(ConnectButton, 60000);  // by assigning setInterval return to variable you can easily stop clicker anytime // clearInterval(colabClicker)
__code-examples__javascript__google_colab_clicker__?
function ConnectButton(){     console.log("Connect pushed");      document.querySelector("#top-toolbar > colab-connect-button").shadowRoot.querySelector("#connect").click()  }  colabClicker = setInterval(ConnectButton, 60000);  // by assigning setInterval return to variable you can easily stop clicker anytime // clearInterval(colabClicker)
  
==============================
1466 at  Tue Oct 12 2021 13:28:37 GMT+0100 (GMT+01:00)
==============================
