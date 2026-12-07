188

Tue Oct 12 2021 11:36:44 GMT+0000 (temps universel coordonné)

 Creating segment for sqrt decomposition

int segment[10000];
int preprocess(int input[], int n) {
        int current_segment = -1;
        int segment_size = sqrt(n);
        for (int i = 0; i < n; i++) {
            if (i % segment_size == 0) {
                current_segment++; //new segment         }          segment[current_segment] += input[i];      }           return segment_size; }

