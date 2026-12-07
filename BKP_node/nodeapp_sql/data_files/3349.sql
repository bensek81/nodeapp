3349

Tue Oct 12 2021 10:59:17 GMT+0100 (GMT+01:00)

 prisma transaction

const [ posts,
totalPosts ] = await prisma.$ transaction(
  [ prisma.post.findMany(
    {
    where
: { title: { contains: 'prisma' } } }
  ),
  prisma.post.count(),
  ]
)

