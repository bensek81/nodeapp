3062

Tue Oct 12 2021 10:58:46 GMT+0100 (GMT+01:00)

 pandas sql commands

SQL_Query = pd.read_sql_query(
  '''select product_name, product_price_per_unit, units_ordered, ((units_ordered) * (product_price_per_unit)) AS revenue from tracking_sales''',
  conn
)

