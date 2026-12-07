==============================
 laravel check request is ajax  
==============================
         /**                 * Display a listing of the resource.          *          * @param  Illuminate\Http\Request $request          * @return Response          */         public function index(Request $request)         {             if($request->ajax()){                 return "AJAX";             }             return "HTTP";         }
  
==============================
3446 at  Tue Oct 12 2021 13:31:59 GMT+0100 (GMT+01:00)
==============================
