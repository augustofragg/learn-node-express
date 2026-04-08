import express from 'express';

const router = express.Router();

router.get('/:from/:to', (req, res) => {
    console.log(req.params)

    const { from, to } = req.params;

    res.json({ 
        flight: { 
            from: from.toUpperCase(), 
            to: to.toUpperCase(), 
            price:500.00
        }
    })
})

export default router;