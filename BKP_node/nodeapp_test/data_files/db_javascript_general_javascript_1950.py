==============================
 inline style vue  
==============================
<div :style="{color: ' #f67e7e'}" ></div>
<div :class="{ 'prop-name': boolVar }"></div>
<div v-bind:style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
<div v-bind:class="{ active: isActive }"></div> 
<div v-bind:class="[{ active: isActive }, errorClass]"></div>
  
==============================
1950 at  Tue Oct 12 2021 13:29:26 GMT+0100 (GMT+01:00)
==============================
