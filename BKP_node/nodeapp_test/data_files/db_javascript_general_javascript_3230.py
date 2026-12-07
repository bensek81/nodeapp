==============================
 js get initials from name  
==============================
const fullName = nameString.split(' '); const initials = fullName.shift().charAt(0) + fullName.pop().charAt(0); return initials.toUpperCase();
const fullName1 = "Noah William"; const fullName2 = "Jackson";  const getInitials = (name) => {   let initials = name.split(' ');      if(initials.length > 1) {     initials = initials.shift().charAt(0) + initials.pop().charAt(0);   } else {     initials = name.substring(0, 2);   }      return initials.toUpperCase(); }  console.log(getInitials(fullName1)) // NW console.log(getInitials(fullName2)) // JA
  
==============================
3230 at  Tue Oct 12 2021 13:31:36 GMT+0100 (GMT+01:00)
==============================
