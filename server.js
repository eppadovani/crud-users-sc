import express from 'express';
import { prisma } from './lib/prisma.js'

const app = express();
app.listen(3000);
app.use(express.json());

const users = [];

app.post('/users', async (req, res) => {
    const user = await prisma.user.create({
        data : {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    });

    res.send(201).json(req.body);
});

app.put('/users/:id', async (req, res) => {
    const user = await prisma.user.updated({
        where: {
            id: req.params.id
        },
        data : {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    });

    res.send(201).json(req.body);
});

app.delete('/users/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.send(200).json({message: 'Usuário removido.'});

})

app.get('/', (req, res) => {
    res.send('<h1>Home</h1>');
});

app.get('/users', async (req, res) => {
    let users = [];

    if (req.query) {
        users = await prisma.user.findMany({
            where: {
                name: req.query.name,
                email: req.query.email,
                age: req.query.age
            }
        });
    } else {
        users = await prisma.user.findMany();
    }

    res.send(200).json(req.body);
});
