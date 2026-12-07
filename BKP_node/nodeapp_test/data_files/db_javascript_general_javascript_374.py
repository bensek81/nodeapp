==============================
 adonis join with multi condictions  
==============================
... let posts = await Posts   .query()   .leftJoin(&lsquo;post_titles&rsquo;, function () {     this     .on(&lsquo;post_titles.post_id&rsquo;, &lsquo;posts.id&rsquo;)     .andOn(&lsquo;post_titles.lang_code&rsquo;, Database.raw(&rsquo;?&rsquo;, [&lsquo;EN&rsquo;]))   }) ...
  
==============================
374 at  Tue Oct 12 2021 13:26:40 GMT+0100 (GMT+01:00)
==============================
