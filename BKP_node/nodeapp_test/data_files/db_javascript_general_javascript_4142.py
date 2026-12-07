==============================
 redirect to link using jquery on new tab  
==============================
function NewTab() {              window.open(                "https://www.yourURL.com", "_blank"); }
window.open("https://www.yourURL.com", "_blank");
var win = window.open('http://stackoverflow.com/', '_blank'); if (win) {     //Browser has allowed it to be opened     win.focus(); } else {     //Browser has blocked it     alert('Please allow popups for this website'); }
  
==============================
4142 at  Tue Oct 12 2021 13:33:10 GMT+0100 (GMT+01:00)
==============================
