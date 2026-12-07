==============================
 how to make graphql request in axios  
==============================
const data = await axios.post(API_URL, {   query: `mutation updateUserCity($id: Int!, $city: String!) {     updateUserCity(userID: $id, city: $city){       id       name       age       city       knowledge{         language         frameworks       }     }   }`,   variables: {     id: 2,     city: 'Test'   } }, {     headers: {       'Content-Type': 'application/json'     }   })
  
==============================
1762 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
