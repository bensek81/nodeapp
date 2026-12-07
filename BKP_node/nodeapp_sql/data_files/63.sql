63

Tue Oct 12 2021 10:53:39 GMT+0100 (GMT+01:00)

 DB::transaction

use Illuminate \ Support \ Facades \ DB;
DB:: transaction(
  function () { DB::
  update
('update users set votes = 1');
DB:: delete('delete from posts');
}
);
DB:: beginTransaction();
try { DB:: insert(...);
DB:: insert(...);
DB:: insert(...);
DB:: commit();
/ / all good } catch (\ Exception $ e) { DB:: rollback();
/ / something went wrong }

