import express from 'express';

const router = express.Router();
router.get('/', (req, res) => {
    res.json({ produtos: [] })
});

router.get('/:id', (req, res) => {

    const { id } = req.params;

    console.log(req.params);

    res.json({id:id, nome: 'Teclado XYZ', price: 90.00 });
})

export default router;