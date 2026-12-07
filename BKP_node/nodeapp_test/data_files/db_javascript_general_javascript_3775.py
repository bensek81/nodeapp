==============================
 object to url params js  
==============================
new URLSearchParams(obj).toString();
$.param( obj ) 
/* 	most answers in the thread do not serialize multi-level objects 	this is probably bloated but works for nested arrays in objects 	     usage:          let querystring = flatten(myComplexJsObject) */  function flatten(object, prefix = ''){     let flatObject = Object.keys(object).reduce((carry, key) => {         const pre = prefix ? prefix + `[${key}]` : '';          if (Array.isArray(object[key])) {             carry = object[key].reduce((array, value, index) => {                 array[(pre || key) + `[${index}]`] = value;                 return array;             }, carry);         } else if (object[key] && typeof object[key] === 'object') {             Object.assign(carry, flatten(object[key], pre || key));         } else {             carry[pre || key] = object[key];         }          return carry;     }, {});      	if(!flatObject || !flatObject.length) return ''; 	let querystring = flatObject.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&'); 	return querystring ? '?' + querystring : querystring; };
  
==============================
3775 at  Tue Oct 12 2021 13:32:34 GMT+0100 (GMT+01:00)
==============================
