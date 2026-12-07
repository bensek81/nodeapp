26

Tue Oct 12 2021 11:27:28 GMT+0000 (temps universel coordonné)

 A value is trying to be set on a copy of a slice from a DataFrame.

# Error: # SettingWithCopyWarning: A value is trying to be set on a copy of a # slice from a DataFrame # As explained in the Source, this warning is usually safe to ignore.You # can disable it by running the following: import pandas as pd pd.options.mode.chained_assignment = None #
default = 'warn'
import pandas as pd pd.options.mode.chained_assignment = None #
default = 'warn'
df[df['A'] > 2]['B'] = new_val # new_val not set in df # rewrite it as below df.loc[df['A'] > 2, 'B'] = new_val >>>
    df = pd.DataFrame(data = data, index = index) >>> df.loc[mask, "z"] = 0 >>> df x y z a 1 1 0 b 2 3 98 c 4 9 0 d 8 27 0 e 16 81 64

