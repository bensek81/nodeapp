==============================
 how to set height of material ui dialog react  
==============================
import { makeStyles } from '@material-ui/core/styles';  const useStyles = makeStyles(theme => ({     dialogPaper: {                 height : '400px'     }, }));  //then in your dialog  <Dialog  classes={{ paper : classes.dialogPaper}} >     //...  </Dialog>
  
==============================
1835 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
