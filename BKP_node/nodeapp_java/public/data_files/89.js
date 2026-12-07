89

Tue Oct 12 2021 12:00:28 GMT+0000 (temps universel coordonné)

 Cannot run program "/data/app/com.example.youtubedownloader-izZN4hCVc13wrYSVvsT0rA==/lib/x86/libpython.bin.so": error=2, No such file or directory

// put This OnCreate   ffmpeg = FFmpeg.getInstance(context); try { 	ffmpeg.loadBinary(new LoadBinaryResponseHandler() { 		@Override            public void onStart() {                Log.d(TAG,"ffmpeg load binary started...");            }             @Override            public void onFailure() {                Log.e(TAG,"ffmpeg load binary failure...");            }             @Override            public void onSuccess() {                Log.d(TAG,"ffmpeg load binary success...");            }             @Override            public void onFinish() {                Log.d(TAG,"ffmpeg load binary finish...");            }        });    } catch (FFmpegNotSupportedException e) {        // Handle if FFmpeg is not supported by device    }

