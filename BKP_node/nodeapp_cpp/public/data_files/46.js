46

Tue Oct 12 2021 11:36:28 GMT+0000 (temps universel coordonné)

 1d fixed length arrays c++

void initarr(int arrgender[TOT_MALE][TOT_FEMALE]) {
        for (int a = 0; a < TOT_MALE; a++) {
            for (int b = 0; b < TOT_FEMALE; b++) {
                arrgender[a][b] = 0;
            }
        }

