==============================
 helmet graphql playground  
==============================
app.use(helmet({ contentSecurityPolicy: (process.env.NODE_ENV === 'production') ? undefined : false }));
  
==============================
1499 at  Tue Oct 12 2021 13:28:40 GMT+0100 (GMT+01:00)
==============================
