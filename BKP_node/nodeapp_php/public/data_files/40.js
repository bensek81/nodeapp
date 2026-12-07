40

Tue Oct 12 2021 10:12:04 GMT+0000 (temps universel coordonné)

 404 page in laravel

//step 1 ) create the errors/404.blade.php in view.  // step 2 ) go to Handler.php and replace the render function to belwo function.   public function render($request, Throwable $exception)     {         if ($exception instanceof AccessDeniedHttpException) {             return response(view('errors.404'), 404);         }         return parent::render($request, $exception);     }
//Access error code in view  @if(isset($exception) && $exception->getStatusCode() == 404)  @endif
/**  * Render an exception into an HTTP response.  *  * @param  \Illuminate\Http\Request  $request  * @param  \Exception  $exception  * @return \Illuminate\Http\Response  */
public
function render($request, Exception $exception) {
    if ($this - > isHttpException($exception)) {
        if ($exception - > getStatusCode() == 404) {
            return response() - > view('errors.'.
                '404', [], 404);
        }
    }
    return parent::render($request, $exception);
}

