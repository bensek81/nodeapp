==============================
 frameworks  nodejs  nodejs how to use await in foreach loop  
==============================
async function printFiles () {
  const files = await getFilePaths();

  await Promise.all(files.map(async (file) => {
    const contents = await fs.readFile(file, 'utf8')
    console.log(contents)
  }));
}async function printFiles () {
  const files = await getFilePaths();

  for (const file of files) {
    const contents = await fs.readFile(file, 'utf8');
    console.log(contents);
  }
}
  
==============================
762 at  Thu Oct 14 2021 20:41:49 GMT+0100 (GMT+01:00)
==============================
