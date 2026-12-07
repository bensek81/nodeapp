144

Thu Oct 14 2021 19:40:02 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  detect nodejs

(function() {

    // Establish the root object, `window` in the browser, or `global` on the server.
    var root = this;

    // Create a reference to this
    var _ = new Object();

    var isNode = false;

    // Export the Underscore object for **CommonJS**, with backwards-compatibility
    // for the old `require()` API. If we're not in CommonJS, add `_` to the
    // global object.
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = _;
        root._ = _;
        isNode = true;
    } else {
        root._ = _;
    }
})();

