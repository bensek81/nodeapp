==============================
 mixpanel api data parsing  
==============================
      const regex = /}}/ig       const commaEndOfObjects = response.data.replace(regex, '}},');       const lastCommaToRemove = commaEndOfObjects.lastIndexOf('}},') + 2       const removeLastComma = commaEndOfObjects.slice(0, lastCommaToRemove) + commaEndOfObjects.slice(lastCommaToRemove +1);       const onlySingleQuotes = removeLastComma.replace(/'/g, '"');       const insideArray = `[${onlySingleQuotes}]`       const result = JSON.parse(insideArray)
  
==============================
3560 at  Tue Oct 12 2021 13:32:13 GMT+0100 (GMT+01:00)
==============================
