==============================
 frameworks  nodejs  nodejs add new property array object  
==============================
const data = [{ name: 'dendi', age: 23 }, { name: 'dhani' }]
const result = data.filter((v, i) => {
	if (!Object.keys(v).includes('age')) {
		Object.defineProperty(v, 'age', {
			value: 25,
			writeable: true,
			enumerable: true
		})
	}
	return v
})  
==============================
683 at  Thu Oct 14 2021 20:41:40 GMT+0100 (GMT+01:00)
==============================
