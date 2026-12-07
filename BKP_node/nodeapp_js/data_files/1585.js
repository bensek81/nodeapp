1585

Mon Oct 04 2021 19:27:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  mongodb $or for array items  ?

// Documents [{ 	...,   	id: "doc1",     tags: ["tag 1", "tag 2"] }]  // Find documents which match all input tags const inputTags = ["tag 1", "tag 2"] const results = await Collection.find({ 	tags: {     	$all: inputTags     } })  // Find documents which include at least one tag from input tags const results = await Collection.find({ 	tags: {     	$in: inputTags     } })

