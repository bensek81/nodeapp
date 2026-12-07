==============================
 enzyme adapter react 17  
==============================
npm install --save-dev @wojtekmaj/enzyme-adapter-react-17 	// or yarn add --dev @wojtekmaj/enzyme-adapter-react-17  import Enzyme from 'enzyme'; // Import Adapter import Adapter from '@wojtekmaj/enzyme-adapter-react-17'; //use adapter Enzyme.configure({ adapter: new Adapter() }); 
import { configure } from 'enzyme'; import Adapter from 'enzyme-adapter-react-16'; //dont forget to install 'enzyme-adapter-react-(your React version)' dependency //In this case 'enzyme-adapter-react-16'  configure({ adapter: new Adapter() });
npm i --save-dev enzyme enzyme-adapter-react-16
import Enzyme from 'enzyme'; import Adapter from '@wojtekmaj/enzyme-adapter-react-17';  Enzyme.configure({ adapter: new Adapter() });
how to fix this use this  "peerDependencies": {     "react": "^16.13.1",     "react-dom": "^16.13.1"   }
  
==============================
1110 at  Tue Oct 12 2021 13:27:56 GMT+0100 (GMT+01:00)
==============================
