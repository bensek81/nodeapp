1511

Mon Oct 04 2021 19:27:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  laravel check request is ajax  ?

/**                 * Display a listing of the resource.          *          * @param  IlluminateHttpRequest $request          * @return Response          */
public
function index(Request $request) {
    if ($request - > ajax()) {
        return "AJAX";
    }
    return "HTTP";
}

