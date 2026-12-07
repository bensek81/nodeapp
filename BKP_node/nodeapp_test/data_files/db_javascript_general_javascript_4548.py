==============================
 toggle react js more items  
==============================
import React, {useState} from 'react'  const [toggleItems, setToggleItems] = useState(   [     {     	name: 'First',       	active: false     },     {     	name: 'Second'       	active: false,     }   ] )  const toggle = () => {   setToggleItems(old => old.map(item => {   		item.active = !item.active     	return item   	})   ) }  console.log(toggleItems)
  
==============================
4548 at  Tue Oct 12 2021 13:33:51 GMT+0100 (GMT+01:00)
==============================
