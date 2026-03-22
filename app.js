// Función para mostrar el estado de carga
function showLoading() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<div class="loading">Cargando...</div>';
}

// Función para mostrar errores
function showError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `<div class="error">❌ Error: ${message}</div>`;
}

// Función 1: Obtener Pokémon y mostrar en XML
async function getPokemonXML() {
    const pokemonName = document.getElementById('pokemonName').value.trim().toLowerCase();
    
    if (!pokemonName) {
        showError('Por favor, introduce el nombre de un Pokémon');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`/api/pokemon/${pokemonName}/xml`);
        
        if (!response.ok) {
            throw new Error('Pokémon no encontrado');
        }
        
        const xmlText = await response.text();
        
        // Mostrar el XML formateado
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h3>📄 XML del Pokémon</h3>
            <div class="xml-output">${escapeHtml(xmlText)}</div>
        `;
        
    } catch (error) {
        showError(error.message);
    }
}

// Función 2: Mostrar habilidades del Pokémon
async function showPokemonAbilities() {
    const pokemonName = document.getElementById('pokemonName').value.trim().toLowerCase();
    
    if (!pokemonName) {
        showError('Por favor, introduce el nombre de un Pokémon');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`/api/pokemon/${pokemonName}`);
        
        if (!response.ok) {
            throw new Error('Pokémon no encontrado');
        }
        
        const pokemon = await response.json();
        
        // Extraer habilidades
        const abilities = pokemon.abilities.map(ability => ({
            name: ability.ability.name,
            isHidden: ability.is_hidden,
            slot: ability.slot
        }));
        
        // Mostrar habilidades
        const abilitiesHtml = abilities.map(ability => `
            <div class="ability-item">
                <strong>${ability.name.toUpperCase()}</strong>
                ${ability.isHidden ? '<span style="color: #ff9800;"> (Oculta)</span>' : ''}
                <br>
                <small>Slot: ${ability.slot}</small>
            </div>
        `).join('');
        
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h3>✨ Habilidades de ${pokemon.name.toUpperCase()}</h3>
            <div class="abilities">
                ${abilitiesHtml || '<p>No hay habilidades disponibles</p>'}
            </div>
            <div style="margin-top: 15px;">
                <p><strong>Nombre:</strong> ${pokemon.name}</p>
                <p><strong>ID:</strong> ${pokemon.id}</p>
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
            </div>
        `;
        
    } catch (error) {
        showError(error.message);
    }
}

// Función 3: Mostrar imagen del Pokémon
async function showPokemonImage() {
    const pokemonName = document.getElementById('pokemonName').value.trim().toLowerCase();
    
    if (!pokemonName) {
        showError('Por favor, introduce el nombre de un Pokémon');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`/api/pokemon/${pokemonName}`);
        
        if (!response.ok) {
            throw new Error('Pokémon no encontrado');
        }
        
        const pokemon = await response.json();
        
        // Obtener la URL de la imagen (sprite frontal por defecto)
        const imageUrl = pokemon.sprites.front_default;
        const backImageUrl = pokemon.sprites.back_default;
        
        // Mostrar la imagen y más información
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = `
            <h3>🎨 Imagen de ${pokemon.name.toUpperCase()}</h3>
            <div class="pokemon-image">
                <img src="${imageUrl}" alt="${pokemon.name}" />
                ${backImageUrl ? `<img src="${backImageUrl}" alt="${pokemon.name} trasero" style="margin-left: 10px;" />` : ''}
            </div>
            <div style="margin-top: 15px;">
                <p><strong>Nombre:</strong> ${pokemon.name}</p>
                <p><strong>Tipo(s):</strong> ${pokemon.types.map(t => t.type.name).join(', ')}</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <details>
                    <summary>Ver más información</summary>
                    <div style="margin-top: 10px;">
                        <p><strong>Experiencia base:</strong> ${pokemon.base_experience}</p>
                        <p><strong>Estadísticas:</strong></p>
                        <ul>
                            ${pokemon.stats.map(stat => `<li>${stat.stat.name}: ${stat.base_stat}</li>`).join('')}
                        </ul>
                    </div>
                </details>
            </div>
        `;
        
    } catch (error) {
        showError(error.message);
    }
}

// Función auxiliar para escapar HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Permitir buscar con Enter
document.getElementById('pokemonName').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getPokemonXML();
    }
});