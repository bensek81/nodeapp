31

Tue Oct 12 2021 11:49:59 GMT+0000 (temps universel coordonné)

 @keyframes

//css keyframes #image{ 	  width: 100px; 	  height: 100px; 	  background-color: red; 	  position: relative; 	  animation: monFrame 5s linear 2s infinite alternate;  	} 	@keyframes monFrame { 	  0%   {left:0px; top:0px;} 	  25%  {left:500px; top:0px;} 	  50%  {left:500px; top:500px;} 	  75%  {left:0px; top:500px;} 	  100% {left:0px; top:0px;}      } 
p {
    animation - duration: 25 s;
    animation - name: slidein;
}
@keyframes slidein {
    from {
        margin - left: 100 % ;
        width: 300 % ;
    }
    75 % {
        font - size: 300 % ;margin - left: 25 % ;width: 150 % ;
    }
    to {
        margin - left: 0 % ;
        width: 100 % ;
    }
}
@keyframes mymove {
    from {
        top: 0 px;
    }
    to {
        top: 200 px;
    }
}
@keyframes mymove {
    0 % {
        top: 0 px;
    }
    50 % {
        top: 50 px;
    }
    75 % {
        top: 40 px;
    }
    100 % {
        top: 0 px;
    }
}

