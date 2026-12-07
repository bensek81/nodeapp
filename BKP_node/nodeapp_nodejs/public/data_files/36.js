36

Thu Oct 14 2021 19:39:46 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  NodeJS get rootpath of our project

import path from 'path';
import {
    fileURLToPath
} from 'url';

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

