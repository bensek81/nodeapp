112

Tue Oct 12 2021 11:50:08 GMT+0000 (temps universel coordonné)

 CSS media queries ejemplos

@media only screen and(max - width: 1200 px) {
    /*Tablets [601px -> 1200px]*/ }
@media only screen and(max - width: 600 px) {
    /*Big smartphones [426px -> 600px]*/ }
@media only screen and(max - width: 425 px) {
    /*Small smartphones [325px -> 425px]*/ }
/* (320x480) iPhone (Original, 3G, 3GS) */
@media only screen and(min - device - width: 320 px) and(max - device - width: 480 px) {
    /* insert styles here */ } /* (320x480) Smartphone, Portrait */
@media only screen and(device - width: 320 px) and(orientation: portrait) {
    /* insert styles here */ } /* (320x480) Smartphone, Landscape */
@media only screen and(device - width: 480 px) and(orientation: landscape) {
    /* insert styles here */ } /* (480x800) Android */
@media only screen and(min - device - width: 480 px) and(max - device - width: 800 px) {
    /* insert styles here */ } /* (640x960) iPhone 4 & 4S */
@media only screen and(min - device - width: 640 px) and(max - device - width: 960 px) {
    /* insert styles here */ } /* (720x1280) Galaxy Nexus, WXGA */
@media only screen and(min - device - width: 720 px) and(max - device - width: 1280 px) {
    /* insert styles here */ } /* (720x1280) Galaxy Nexus, Landscape */
@media only screen and(min - device - width: 720 px) and(max - device - width: 1280 px) and(orientation: landscape) {
    /* insert styles here */ } /* (1024x768) iPad 1 & 2, XGA */
@media only screen and(min - device - width: 768 px) and(max - device - width: 1024 px) {
    /* insert styles here */ } /* (768x1024) iPad 1 & 2, Portrait */
@media only screen and(min - device - width: 768 px) and(max - device - width: 1024 px) and(orientation: portrait) {
    /* insert styles here */ } /* (1024x768) iPad 1 & 2, Landscape */
@media only screen and(min - device - width: 768 px) and(max - device - width: 1024 px) and(orientation: landscape) {
    /* insert styles here */ } /* (2048x1536) iPad 3 */
@media only screen and(min - device - width: 1536 px) and(max - device - width: 2048 px) {
    /* insert styles here */ } /* (1280x720) Galaxy Note 2, WXGA */
@media only screen and(min - device - width: 720 px) and(max - device - width: 1280 px) {
    /* insert styles here */ } /* (1366x768) WXGA Display */
@media screen and(max - width: 1366 px) {
    /* insert styles here */ } /* (1280x1024) SXGA Display */
@media screen and(max - width: 1280 px) {
    /* insert styles here */ } /* (1440x900) WXGA+ Display */
@media screen and(max - width: 1440 px) {
    /* insert styles here */ } /* (1680x1050) WSXGA+ Display */
@media screen and(max - width: 1680 px) {
    /* insert styles here */ } /* (1920x1080) Full HD Display */
@media screen and(max - width: 1920 px) {
    /* insert styles here */ } /* (1600x900) HD+ Display */
@media screen and(max - width: 1600 px) {
    /* insert styles here */ }

