34

Tue Oct 12 2021 11:27:29 GMT+0000 (temps universel coordonné)

 AttributeError: 'Timedelta' object has no attribute 'minutes'

df['minutes'] = df['time'].dt.total_seconds() / 60
# Use either
import datetime datetime.datetime.timedelta() # or from datetime
import datetime datetime.timedelta() # But do not use(as you currently are): from datetime
    import
    datetime datetime.datetime.timedelta()

