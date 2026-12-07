157

Mon Oct 11 2021 22:00:14 GMT+0000 (temps universel coordonné)

 Get total duration of video files in a directory

find. - maxdepth 1 - iname '*.mp4' - exec ffprobe - v quiet - of csv = p = 0 - show_entries format = duration {}\;
149.233333 130.146667 275.690000 find. - maxdepth 1 - iname '*.mp4' - exec ffprobe - v quiet - of csv = p = 0 - show_entries format = duration {}\; | paste - sd + - | bc 555.070000

