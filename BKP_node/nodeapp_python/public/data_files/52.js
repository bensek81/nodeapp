52

Tue Oct 12 2021 11:27:31 GMT+0000 (temps universel coordonné)

 Can only use .dt accessor with datetimelike values

df['Date'] = pd.to_datetime(df['Date'], errors = 'coerce')

