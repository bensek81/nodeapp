==============================
 frameworks  nodejs  node require fs not found  
==============================
module.exports = {
  webpack: (config, { isServer }) => {
    // Fixes npm packages that depend on `fs` module
    if (!isServer) {
      config.node = {
        fs: 'empty'
      }
    }

    return config
  }
}  
==============================
644 at  Thu Oct 14 2021 20:41:35 GMT+0100 (GMT+01:00)
==============================
