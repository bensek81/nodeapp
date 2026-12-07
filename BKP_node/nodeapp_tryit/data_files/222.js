222

Mon Oct 04 2021 19:24:21 GMT+0100 (GMT+01:00)

  code-examples  javascript  async fetch api call  ?

async function getUserAsync(name) {
        try {
            let response = await fetch(`https://api.github.com/users/${name}`);
            return await response.json();
        } catch (err) {
            console.error(err); // Handle errors here   } }

