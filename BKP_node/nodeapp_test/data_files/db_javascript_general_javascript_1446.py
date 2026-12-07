==============================
 getstaticpaths with redux  
==============================
import store from '.../store';  export const getStaticPaths: GetStaticPaths = async () => {   const state = store.getState();    const paths = state.user.users.map((user) => {     return (       {params: {username: user.username}}     );   });    return {paths, fallback: false} };
  
==============================
1446 at  Tue Oct 12 2021 13:28:35 GMT+0100 (GMT+01:00)
==============================
