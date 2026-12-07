==============================
 how to add keyframe in emotion stled  
==============================
/** @jsx jsx */ import { jsx, css, keyframes } from '@emotion/core'  const bounce = keyframes`   from, 20%, 53%, 80%, to {     transform: translate3d(0,0,0);   }    40%, 43% {     transform: translate3d(0, -30px, 0);   }    70% {     transform: translate3d(0, -15px, 0);   }    90% {     transform: translate3d(0,-4px,0);   } `  render(   <div     css={css`       animation: ${bounce} 1s ease infinite;     `}   >     some bouncing text!   </div> )
  
==============================
1543 at  Tue Oct 12 2021 13:28:45 GMT+0100 (GMT+01:00)
==============================
