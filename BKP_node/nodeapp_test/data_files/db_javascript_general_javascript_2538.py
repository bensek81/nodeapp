==============================
 javascript redirect to route laravel  
==============================
window.location.href = "{{ route('show-all-prescription')}}"; 
path = "{{route('dashboard')}}"; window.location.href = path;
Route::post('/user/profile', function () {     // Update the user's profile...      return redirect('/dashboard')->with('status', 'Profile updated!'); });
  
==============================
2538 at  Tue Oct 12 2021 13:30:27 GMT+0100 (GMT+01:00)
==============================
