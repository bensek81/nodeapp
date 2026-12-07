==============================
 : Timeout - Async callback was not invoked within the 5000 ms timeout specified by jest.setTimeout.Timeout - Async callback was not invoked within the 5000 ms timeout specified by jest.setTimeout.Error:  
==============================
// add this in your test   beforeEach(() => {   jest.useFakeTimers()   jest.setTimeout(100000) })  afterEach(() => {   jest.clearAllTimers() })
// jest.config.js module.exports = {   // setupTestFrameworkScriptFile has been deprecated in   // favor of setupFilesAfterEnv in jest 24   setupFilesAfterEnv: ['./jest.setup.js'] }  // jest.setup.js jest.setTimeout(30000)
Timeout &ndash; Async callback was not invoked within the 5000 ms timeout specified by jest.setTimeout
  
==============================
21 at  Tue Oct 12 2021 13:26:01 GMT+0100 (GMT+01:00)
==============================
