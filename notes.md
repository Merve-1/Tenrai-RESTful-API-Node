As the TenraiClient instance is created 3 times (Anime, Manga, index)
That why there is 3 API requests
![alt text](image.png)

Why singleton will be implemented as each instacne has its own cache, requestCount, lastRequestAt
after singleton we will guarantee that only one TenraiClient instace exits 
and the same will be implemented with logger 

![alt text](image-1.png)