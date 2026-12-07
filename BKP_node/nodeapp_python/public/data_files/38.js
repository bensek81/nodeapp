38

Tue Oct 12 2021 11:27:29 GMT+0000 (temps universel coordonné)

 AttributeError: module 'librosa' has no attribute 'display' site:stackoverflow.com

# just
import the display
import librosa.display plt.figure(figsize = (12, 4)) librosa.display.waveplot(data, sr = sampling_rate)

