```ts
import { createServer } from "node:http";


const server = createServer((req, res) => {
    res.end(JSON.stringify({
        data:"hello World"
    }))
})

server.listen(3000,() => {
    console.log(`Servidor funcionado http://localhost:3000`);
});
```

```ts
server.post('/teste/:idParam',(req, res) => {

    const { idParam } = req.params;

    const { name , age } = req.body;

    const { quantity, priceLimit} = req.query;

    res.json({id:idParam, userBody:{name,age}, productFilter: {quantity, priceLimit} });
})
```