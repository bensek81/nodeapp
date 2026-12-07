1367

Mon Oct 04 2021 19:26:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  js clean nested undefined props  ?

const removeEmpty = (obj) => {
    let newObj = {};
    Object.keys(obj).forEach((key) => {
        if (obj[key] === Object(obj[key])) newObj[key] = removeEmpty(obj[key]);
        else if (obj[key] !== undefined) newObj[key] = obj[key];
    });
    return newObj;
};

