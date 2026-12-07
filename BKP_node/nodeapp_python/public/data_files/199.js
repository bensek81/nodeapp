199

Tue Oct 12 2021 11:27:47 GMT+0000 (temps universel coordonné)

 RuntimeError: Attempting to deserialize object on a CUDA device but torch.cuda.is available()

model = torch.load('mymodel.pt', map_location = torch.device('cpu'))

