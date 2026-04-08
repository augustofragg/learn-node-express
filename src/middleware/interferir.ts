import type { RequestHandler } from "express";

export const interferir: RequestHandler = (req, res, next) => {
    const logged = false;
    if (logged) {
        console.log('Dentro do MiddleWare');
        next();
    }
    else {
        res.status(403).json({ error: 'Erro de Middleware'});
    }
}