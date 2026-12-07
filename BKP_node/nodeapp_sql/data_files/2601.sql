2601

Tue Oct 12 2021 10:57:58 GMT+0100 (GMT+01:00)

 operator in sql

You use the operators in any clause (except the From clause)  With Date and Timestamp - can only use addition and subtraction  Add (+), Subtract (-), Multiply (*), Divide (/)
=	Checks if the values of two operands are equal or not, if yes then condition becomes true.	(a = b) is not true. !=	Checks if the values of two operands are equal or not, if values are not equal then condition becomes true.	(a != b) is true. <>	Checks if the values of two operands are equal or not, if values are not equal then condition becomes true.	(a <> b) is true. >	Checks if the value of left operand is greater than the value of right operand, if yes then condition becomes true.	(a > b) is not true. <	Checks if the value of left operand is less than the value of right operand, if yes then condition becomes true.	(a < b) is true. >=	Checks if the value of left operand is greater than or equal to the value of right operand, if yes then condition becomes true.	(a >= b) is not true. <=	Checks if the value of left operand is less than or equal to the value of right operand, if yes then condition becomes true.	(a <= b) is true. !<	Checks if the value of left operand is not less than the value of right operand, if yes then condition becomes true.	(a !< b) is false. !>	Checks if the value of left operand is not greater than the value of right operand, if yes then condition becomes true.	(a !> b) is true.
(IN) operator in sql like "OR" operator For example:  Select * From employees Where department_id "IN" (60,90);

