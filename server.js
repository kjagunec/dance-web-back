require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Express backend za plesnu školu uspješno radi na Vercelu!'
    });
});

app.get('/api/courses', (req, res) => {
    res.json([
        {
            id: 2,
            title: 'Početni tečaj standardnih, latinskoameričkih i društvenih plesova (6 sati mjesečno) | PONEDJELJKOM',
            description: 'Disco fox, Salsa, Cha Cha Cha, Foxtrot, Rumba, Engleski valcer, Bečki valcer, Tango, Samba, Rock´n´Roll',
            time: '20:00 - 21:30h',
            day: 'PONEDJELJAK',
            location: 'Ilica 168, 1. kat',
            price: '45€ (za 4 termina po 1.5h)'
        },
        {
            id: 3,
            title: 'Napredni tečaj standardnih, latinskoameričkih i društvenih plesova (6 sati mjesečno) | PONEDJELJKOM',
            description: 'Disco fox, Salsa, Cha Cha Cha, Foxtrot, Rumba, Engleski valcer, Bečki valcer, Tango, Samba, Rock´n´Roll',
            time: '20:00 - 21:30h',
            day: 'SRIJEDA',
            location: 'Ilica 168, 1. kat',
            price: '45€ (za 4 termina po 1.5h)'
        }
    ]);
});

app.get('/api/courses/private', (req, res) => {
    res.json([
        {
            id: 1,
            title: 'Privatni satovi za parove i mladence',
            description: 'POPUST NA 5 SATI (200€) I NA 10 SATI (350€)',
            time: 'Po dogovoru!',
            day: 'Po dogovoru!',
            location: 'Ilica 168, 1. kat',
            price: '45€ za 1h'
        }
    ]);
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server lokalno radi na http://localhost:${PORT}`);
    });
}

module.exports = app;