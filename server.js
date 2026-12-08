const express = require('express');
const path = require('path');

const app = express();

const mensaje = process.env.MENSAJE || 'Calculadora del reto M4S1';

app.get('/api/info', (req, res) => {
    res.json({ mensaje });
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/calcular', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    const operacion = req.query.operacion;

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: 'Ingresa dos números válidos.'
        });
    }

    let resultado;

    switch (operacion) {
        case 'sumar':
            resultado = a + b;
            break;

        case 'restar':
            resultado = a - b;
            break;

        case 'multiplicar':
            resultado = a * b;
            break;

        case 'dividir':
            if (b === 0) {
                return res.status(400).json({
                    error: 'No se puede dividir entre cero.'
                });
            }
            resultado = a / b;
            break;

        default:
            return res.status(400).json({
                error: 'Operación no válida.'
            });
    }

    res.json({ resultado });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Calculadora disponible en el puerto ${PORT}`);
});