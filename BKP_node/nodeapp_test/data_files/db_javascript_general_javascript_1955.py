==============================
 insert condition in a object javascript  
==============================
const a = {    ...(someCondition && {b: 5}) } 
const a = {    ...(someCondition? {b: 5}: {} ) }
const arr = [   ...(isConditionTrue() ? [{     key: 'value'   }] : []) ];  const obj = {   ...(isConditionTrue() ? {key: 'value'} : {}) }; 
  
==============================
1955 at  Tue Oct 12 2021 13:29:26 GMT+0100 (GMT+01:00)
==============================
