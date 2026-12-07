==============================
 enzyme configure adapter  
==============================
import { configure } from 'enzyme'; import Adapter from 'enzyme-adapter-react-16'; //dont forget to install 'enzyme-adapter-react-(your React version)' dependency //In this case 'enzyme-adapter-react-16'  configure({ adapter: new Adapter() });
  
==============================
1113 at  Tue Oct 12 2021 13:27:56 GMT+0100 (GMT+01:00)
==============================
