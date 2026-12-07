768

Tue Oct 12 2021 10:40:16 GMT+0000 (temps universel coordonné)

 change highlight color html

::selection {
    background: #ffb7b7; /* WebKit/Blink Browsers */
}::-moz - selection {
        background: #ffb7b7; /* Gecko Browsers */
    }::-moz - selection {
        /* Code for Firefox */
        color: red;background: yellow;
    }::selection {
        color: red;background: yellow;
    }
    /*** Works on common browsers ***/
    ::selection {
        background - color: #352e7e;     color: # fff;
    } /*** Mozilla based browsers ***/ ::-moz - selection {
        background - color: #352e7e;     color: # fff;
    } /***For Other Browsers ***/ ::-o - selection {
        background - color: #352e7e;     color: # fff;
    }::-ms - selection {
        background - color: #352e7e;     color: # fff;
    } /*** For Webkit ***/ ::-webkit - selection {
        background - color: #352e7e;     color: # fff;
    }

