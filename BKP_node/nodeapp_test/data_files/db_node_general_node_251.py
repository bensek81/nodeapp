==============================
 frameworks  nodejs  how to detech ctrl+C exist in nodejs  
==============================
export const detectKeyboard = () => {
	process.openStdin().on('keypress', function (_, key) {
		if (key && key.name === 'c' && key.ctrl) {
			deleteData()
			process.exit()
		}
	})
}
  
==============================
251 at  Thu Oct 14 2021 20:40:27 GMT+0100 (GMT+01:00)
==============================
