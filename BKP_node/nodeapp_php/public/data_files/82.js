82

Tue Oct 12 2021 10:12:10 GMT+0000 (temps universel coordonné)

 Class 'App\Http\Controllers\View' not found

use Illuminate\ Support\ Facades\ View;
return\ View::make('tickets.bus.index');
use Response;
Or use full namespace: return\ Response::json(...);
Or just use helper: return response() - > json(...);

