4144

Tue Oct 12 2021 11:00:37 GMT+0100 (GMT+01:00)

 sql select sum group by id laravel join

$ users = User::
select
(
    'users*',
    'analytics.*',
    DB:: raw('SUM(analytics.revenue) As revenue')
  ) - > leftJoin('analytics', 'analytics.user_id', '=', 'users.id') - >
where
('analytics.date', Carbon:: today() - > toDateString()) - > get();

