43

Tue Oct 12 2021 10:12:05 GMT+0000 (temps universel coordonné)

 419 unknown status

//It's an error of csrf token, there is multiples ways to fix it, too much to  //write a grepper answer on.  //419 : error of csrf token  //Common way to fix it, try this $.ajaxSetup({     headers: {         'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')     } });
Use this in the head section: < meta name = "csrf-token"
content = "{{ csrf_token() }}" > and get the csrf token in ajax: $.ajaxSetup({
    headers: {
        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
    }
});

