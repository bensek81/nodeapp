==============================
 frameworks  nodejs  NodeJS get rootpath of our project  
==============================
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
  
==============================
36 at  Thu Oct 14 2021 20:39:46 GMT+0100 (GMT+01:00)
==============================
