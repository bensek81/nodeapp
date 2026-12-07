12

Tue Oct 12 2021 11:27:26 GMT+0000 (temps universel coordonné)

 >>> import numpy Illegal instruction (core dumped)

Confirmed.Just
for the record, this solution(overriding environment variable) allows numpy to be loaded despite the wrong CPU detection: >>>
    import os >>> os.environ["OPENBLAS_CORETYPE"] = "nehalem" >>>
    import numpy as np >>>

