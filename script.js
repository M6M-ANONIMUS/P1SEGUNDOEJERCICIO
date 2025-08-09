const pi = 3.1416;

function showOption(option) {
    const container = document.getElementById('option-container');
    let content = '';
    
    switch(option) {
        case 1:
            content = `
                <h3>1. Cuadrado</h3>
                <label for="side">Lado:</label>
                <input type="number" id="side" value="5">
                <button onclick="calculateSquare()">Calcular</button>
            `;
            document.getElementById('result-text').innerText = 'Calculando Cuadrado...';
            break;
        case 2:
            content = `
                <h3>2. Rectángulo</h3>
                <label for="width">Ancho:</label>
                <input type="number" id="width" value="10"><br><br>
                <label for="height">Alto:</label>
                <input type="number" id="height" value="5">
                <button onclick="calculateRectangle()">Calcular</button>
            `;
            document.getElementById('result-text').innerText = 'Calculando Rectángulo...';
            break;
        case 3:
            content = `
                <h3>3. Triángulo</h3>
                <label for="base">Base:</label>
                <input type="number" id="base" value="10"><br><br>
                <label for="height_t">Altura:</label>
                <input type="number" id="height_t" value="8">
                <button onclick="calculateTriangle()">Calcular</button>
            `;
            document.getElementById('result-text').innerText = 'Calculando Triángulo...';
            break;
        case 4:
            content = `
                <h3>4. Esfera</h3>
                <label for="radius">Radio:</label>
                <input type="number" id="radius" value="5">
                <button onclick="calculateSphere()">Calcular</button>
            `;
            document.getElementById('result-text').innerText = 'Calculando Esfera...';
            break;
        case 5:
            content = `
                <h3>5. Vector Inverso</h3>
                <p>Ingresa 10 números.</p>
                <button onclick="reverseVector()">Ingresar y Invertir</button>
            `;
            document.getElementById('result-text').innerText = 'Calculando Vector Inverso...';
            break;
    }
    container.innerHTML = content;
}

// Función para calcular el cuadrado
function calculateSquare() {
    const side = parseFloat(document.getElementById('side').value);
    const area = side * side;
    const perimeter = 4 * side;
    document.getElementById('result-text').innerHTML = `
        Área del Cuadrado: ${area.toFixed(2)}<br>
        Perímetro del Cuadrado: ${perimeter.toFixed(2)}
    `;
}

// Función para calcular el rectángulo
function calculateRectangle() {
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    const area = width * height;
    const perimeter = 2 * (width + height);
    document.getElementById('result-text').innerHTML = `
        Área del Rectángulo: ${area.toFixed(2)}<br>
        Perímetro del Rectángulo: ${perimeter.toFixed(2)}
    `;
}

// Función para calcular el triángulo
function calculateTriangle() {
    const base = parseFloat(document.getElementById('base').value);
    const height = parseFloat(document.getElementById('height_t').value);
    const area = (base * height) / 2;
    document.getElementById('result-text').innerHTML = `
        Área del Triángulo: ${area.toFixed(2)}
    `;
}

// Función para calcular la esfera (área)
function calculateSphere() {
    const radius = parseFloat(document.getElementById('radius').value);
    const area = 4 * pi * Math.pow(radius, 2);
    document.getElementById('result-text').innerHTML = `
        Área de la Esfera: ${area.toFixed(2)}
    `;
}

// Función para el vector inverso
function reverseVector() {
    let numbers = [];
    for(let i = 0; i < 10; i++) {
        let num = prompt(`Ingresa el número ${i + 1} de 10:`);
        if (num === null) {
            // Si el usuario cancela, salimos del bucle
            document.getElementById('result-text').innerText = 'Operación cancelada.';
            return;
        }
        numbers.push(parseFloat(num));
    }
    
    const reversedNumbers = numbers.reverse();
    document.getElementById('result-text').innerHTML = `
        Vector original: [${numbers.reverse().join(', ')}]<br>
        Vector en orden inverso: [${reversedNumbers.join(', ')}]
    `;
}