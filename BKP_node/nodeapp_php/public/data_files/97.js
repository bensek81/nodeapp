97

Tue Oct 12 2021 10:12:11 GMT+0000 (temps universel coordonné)

 Create and Print Array in Laravel

@php var_dump($arr);
@endphp
In App - > project.php modal file // NOTE: service #1 : General Translation     public static function translationTypes()     {         return collect([           [             'id' => '1',             'en_title' => 'Medical',           ],           [             'id' => '2',             'en_title' => 'General',           ],           [             'id' => '3',             'en_title' => 'Commercial',           ],           [             'id' => '4',             'en_title' => 'Literary',           ],         ]);     }   In Controller              $translationTypes = Project::translationTypes();  In View                   @foreach($translationTypes as $translationType)                 <option value="{{$translationType['id']}}">{{ $translationType['en_title'] }}</option>                 @endforeach  
@foreach($watchFolder as $w) {
    {
        $w - > name
    }
}
@endforeach

