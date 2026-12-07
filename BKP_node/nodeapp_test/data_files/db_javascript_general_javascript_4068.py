==============================
 react props.children proptype  
==============================
import PropTypes from 'prop-types'  ...  static propTypes = {     children: PropTypes.oneOfType([         PropTypes.arrayOf(PropTypes.node),         PropTypes.node     ]).isRequired } 
  
==============================
4068 at  Tue Oct 12 2021 13:33:02 GMT+0100 (GMT+01:00)
==============================
