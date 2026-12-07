==============================
 enzyme change input value  
==============================
input.simulate('change', { target: { value: 'Hello' } })
let wrapped = mount(<Component />); expect(wrapped.find("input").get(0).props.value).toEqual("something");
  
==============================
1111 at  Tue Oct 12 2021 13:27:56 GMT+0100 (GMT+01:00)
==============================
