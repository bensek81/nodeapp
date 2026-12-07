6

Tue Oct 12 2021 10:12:01 GMT+0000 (temps universel coordonné)

 $errors show this error in laravel

@if($errors - > any()) < div class = "alert alert-danger" > < p > < strong > Opps Something went wrong < /strong></p > < ul > @foreach($errors - > all() as $error) < li > {
    {
        $error
    }
} < /li>         @endforeach         </ul > < /div> @endif  @if(session('success'))     <div class="alert alert-success">{{session('success')}}</div > @endif @if(session('error')) < div class = "alert alert-danger" > {
    {
        session('error')
    }
} < /div> @endif 
@if(count($errors) > 0) < div class = "p-1" > @foreach($errors - > all() as $error) < div class = "alert alert-warning alert-danger fade show"
role = "alert" > {
    {
        $error
    }
} < button type = "button"
class = "close"
data - dismiss = "alert"
aria - label = "Close" > < span aria - hidden = "true" > & times; < /span>         </button > < /div>     @endforeach </div > @endif
@if($errors - > any()) {
    {
        implode('', $errors - > all('<div>:message</div>'))
    }
}
@endif
    <
    input type = "text"
name = "firstname" > @if($errors - > has('firstname')) < div class = "error" > {
    {
        $errors - > first('firstname')
    }
} < /div> @endif

