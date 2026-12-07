165

Tue Oct 12 2021 10:12:18 GMT+0000 (temps universel coordonné)

 How to request and display data from db in larave

use Illuminate\ Support\ Facades\ DB;
class UserController extends Controller {
    public
    function index() {
        $users = DB::table('users') - > select('id', 'name', 'email') - > get();
        return view('some-view') - > with('users', $users);
    }
}
$users = DB::table('users') - > get();
foreach($users as $key => $value) { //to get each columns value 	//$value->name }

