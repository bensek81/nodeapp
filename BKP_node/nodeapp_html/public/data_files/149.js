149

Tue Oct 12 2021 10:39:07 GMT+0000 (temps universel coordonné)

 Sweetalert

< script src = "https://unpkg.com/sweetalert/dist/sweetalert.min.js" > < /script> <script>swal("My title", "My description", "success");</script >
    swal({
        title: "Good job!",
        text: "You clicked the button!",
        icon: "success",
        button: "Aww yiss!",
    });
Swal.fire({
        title: '<strong>HTML <u>example</u></strong>',
        icon: 'info',
        html: 'You can use <b>bold text</b>, ' + '<a href="//sweetalert2.github.io">links</a> ' + 'and other HTML tags',
        showCloseButton: true,
        showCancelButton: true,
        focusConfirm: false,
        confirmButtonText: '<i class="fa fa-thumbs-up"></i> Great!',
        confirmButtonAriaLabel: 'Thumbs up, great!',
        cancelButtonText: '<i class="fa fa-thumbs-down"></i>',
        cancelButtonAriaLabel: 'Thumbs down'
    }) <
    script src = "//cdn.jsdelivr.net/npm/sweetalert2@11" > < /script>
swal("Error!", "You clicked the button!", "error");
swal({
    icon: "success",
});
swal("Good job!", "You clicked the button!", "error");
swal("Hello world!");
Swal.fire({
        title: 'Do you want to save the changes?',
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: `Save`,
        denyButtonText: `Don't save`,
    }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
            Swal.fire('Saved!', '', 'success')
        } else if (result.isDenied) {
            Swal.fire('Changes are not saved', '', 'info')
        }
    }) <
    script src = "//cdn.jsdelivr.net/npm/sweetalert2@10" > < /script>

