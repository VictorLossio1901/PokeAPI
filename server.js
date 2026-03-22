const express = require('express');
const axios = require('axios');
const xml2js = require('xml2js');

const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos
app.use(express.static('public'));
app.use(express.json());

// Ruta para obtener Pokémon y convertirlo a XML
app.get('/api/pokemon/:name/xml', async (req, res) => {
    try {
        const pokemonName = req.params.name.toLowerCase();
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        const pokemonData = response.data;
        
        // Convertir a XML
        const builder = new xml2js.Builder();
        const xml = builder.buildObject({
            pokemon: {
                name: pokemonData.name,
                id: pokemonData.id,
                height: pokemonData.height,
                weight: pokemonData.weight,
                abilities: {
                    ability: pokemonData.abilities.map(ability => ({
                        name: ability.ability.name,
                        is_hidden: ability.is_hidden,
                        slot: ability.slot
                    }))
                },
                sprites: {
                    front_default: pokemonData.sprites.front_default,
                    back_default: pokemonData.sprites.back_default
                }
            }
        });
        
        res.setHeader('Content-Type', 'application/xml');
        res.send(xml);
    } catch (error) {
        res.status(404).json({ error: 'Pokémon no encontrado' });
    }
});

// Ruta para obtener datos completos del Pokémon (JSON)
app.get('/api/pokemon/:name', async (req, res) => {
    try {
        const pokemonName = req.params.name.toLowerCase();
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ error: 'Pokémon no encontrado' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});