1362

Mon Oct 04 2021 19:26:53 GMT+0100 (GMT+01:00)

  code-examples  javascript  js check if date is today  ?

const isToday = (someDate) => {
    const today = new Date() return someDate.getDate() == today.getDate() && someDate.getMonth() == today.getMonth() && someDate.getFullYear() == today.getFullYear()
}

