139

Tue Oct 12 2021 09:53:46 GMT+0000 (temps universel coordonné)

 List all the items that have not been part of any purchase order. sql

SELECT DISTINCT I.*, ITO, itemID AS[NULL
    if never ordered] FROM Items As I LEFT JOIN ItemsInOrder AS ITO ON I.itemID = ITO.itemID WHERE ITO, itemID IS NULL
SELECT * FROM Items WHERE itemID NOT IN(SELECT itemID FROM ItemsInOrder)

