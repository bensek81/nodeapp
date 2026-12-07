==============================
 Invalid plugin options for "gatsby-plugin-manifest": - "value" must contain at least one of [icon, icons]  
==============================
In your options for the gatsby-plugin-manifest, point to the directory of your logo            resolve: `gatsby-plugin-manifest`,       options: {         icon: `src/assets/images/logo.png`, // This path is relative to the root of the site.             },
  
==============================
259 at  Mon Oct 11 2021 12:22:23 GMT+0100 (GMT+01:00)
==============================
