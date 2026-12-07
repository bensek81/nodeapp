==============================
 persian number to english js  
==============================
const e2p = s => s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) const e2a = s => s.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])  const p2e = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)) const a2e = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))  const p2a = s => s.replace(/[۰-۹]/g, d => '٠١٢٣٤٥٦٧٨٩'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)]) const a2p = s => s.replace(/[٠-٩]/g, d => '۰۱۲۳۴۵۶۷۸۹'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])  e2p("asdf1234") // asdf۱۲۳۴ e2a("asdf1234") // asdf١٢٣٤ p2e("asdf۱۲۳۴") // asdf1234 a2e("asdf١٢٣٤") // asdf1234 p2a("asdf۱۲۳۴") // asdf١٢٣٤ a2p("asdf١٢٣٤") // asdf۱۲۳۴
  
==============================
3850 at  Tue Oct 12 2021 13:32:41 GMT+0100 (GMT+01:00)
==============================
