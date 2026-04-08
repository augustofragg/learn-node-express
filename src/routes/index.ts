import express from 'express';
import produtosRouter from './produtos.js';
import voosRouter from './voos.js';
import { interferir } from '../middleware/interferir.js';

const router = express.Router();

// router.use(interferir)
router.get('/ping',async (req, res) => {
    // errorFunction();
    res.json({ pong: true })
});

router.use('/produtos',produtosRouter);
router.use('/voos',voosRouter);

router.get("/", (req, res) => {
    res.status(200).json({ data: "Hello World" })        
})

// Exemplo Recebendo dados na Requisição
router.put('/teste/:idParam',(req, res) => {

    const { idParam } = req.params;
    console.log('PARAMS ',req.params);

    const { name , age } = req.body;
    console.log('QUERY ', req.query)

    const { quantity, priceLimit} = req.query;
    console.log('BODY ',req.body);

    res.json({id:idParam, userBody:{name,age}, productFilter: {quantity, priceLimit} });
})

export default router;