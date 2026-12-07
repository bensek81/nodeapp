2068

Tue Oct 12 2021 10:57:06 GMT+0100 (GMT+01:00)

 mysql decimal allow negative values?

/* Negative values are allowed as long as the field is not specified to be unsigned.  Standard SQL requires that DECIMAL(5,2) be able to store any value with five digits and two decimals, so values that can be stored in the salary column range from -999.99 to 999.99 */

