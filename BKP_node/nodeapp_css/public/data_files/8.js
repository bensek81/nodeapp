8

Tue Oct 12 2021 11:49:56 GMT+0000 (temps universel coordonné)

 'charmap' codec can't decode byte 0x81 in pfd

Add encoding: file = open(filename, encoding = "utf8")
#read file as rb mode file_path = f "E:\Project\ezzytrace\media\Invoices\Fedex_invoices\{file_name}"
with open(file_path, 'rb') as f: file_data = f.read() response = HttpResponse(file_data, content_type = 'application/pdf') response['Content-Disposition'] = f 'attachment; filename="{file_name}"'
return response
file = open(filename, encoding = "utf8")

