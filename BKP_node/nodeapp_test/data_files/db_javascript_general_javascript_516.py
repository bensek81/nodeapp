==============================
 autherization token in axios  
==============================
const api = 'your api';  const token = JSON.parse(sessionStorage.getItem('data')); const token = user.data.id; /*take only token and save in token variable*/ axios.get(api , { headers: {"Authorization" : `Bearer ${token}`} }) .then(res => { console.log(res.data); .catch((error) => {   console.log(error) });
  
==============================
516 at  Tue Oct 12 2021 13:26:54 GMT+0100 (GMT+01:00)
==============================
