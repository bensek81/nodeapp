==============================
 graphql disable cache  
==============================
const defaultOptions = { 	watchQuery: { 		fetchPolicy: 'no-cache', 	}, 	query: { 		fetchPolicy: 'no-cache', 	} }  const client = new ApolloClient({ 	link: concat(authMiddleware, httpLink), 	cache: new InMemoryCache(), 	defaultOptions: defaultOptions, }) 
  
==============================
1482 at  Tue Oct 12 2021 13:28:39 GMT+0100 (GMT+01:00)
==============================
