156

Mon Oct 04 2021 19:24:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  adonis join with multi condictions  ?

...
let posts = await Posts.query().leftJoin(‘post_titles’, function() {
    this.on(‘post_titles.post_id’, ‘posts.id’).andOn(‘post_titles.lang_code’, Database.raw(’ ? ’, [‘EN’]))
})...

