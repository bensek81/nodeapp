42

Tue Oct 12 2021 10:12:05 GMT+0000 (temps universel coordonné)

 419 page expired laravel

dont forget to put @csrf in your form <
    meta name = "csrf-token"
content = "{{ csrf_token() }}" > //if not work composer dump-autoload
    <
    meta name = "csrf-token"
content = "{{ csrf_token() }}" >
    $this - > renderable(function(\Exception $e) {
        if ($e - > getPrevious() instanceof\ Illuminate\ Session\ TokenMismatchException) {
            return redirect() - > route('login');
        };
    });

