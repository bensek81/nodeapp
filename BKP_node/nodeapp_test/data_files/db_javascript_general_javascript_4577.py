==============================
 typeerror object(...) is not a function react useParams  
==============================
There is no useParams in the react library? perhaps like me , you were using the wrong import. i expect you use react-router? then you should import the useParams from there. import { useParams } from "react"  (wrong) import React from "react"; import { useParams } from "react-router-dom";(right)
  
==============================
4577 at  Tue Oct 12 2021 13:33:53 GMT+0100 (GMT+01:00)
==============================
