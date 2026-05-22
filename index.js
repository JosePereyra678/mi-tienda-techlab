// index.js

// 1. Definimos la URL base de la FakeStore API
const API_URL = 'https://fakestoreapi.com/products';

// 2. Obtenemos los argumentos de la línea de comandos
const args = process.argv.slice(2);

// Extraemos el método HTTP (args[0]) y el recurso con posible ID (args[1])
const method = args[0]?.toUpperCase(); 
const resourcePath = args[1]; 

// 3. Función principal asíncrona para manejar los comandos
async function runCommand() {
  if (!method || !resourcePath) {
    console.error('Error: Faltan argumentos. Uso: npm run start <METODO> <recurso/id> [datos...]');
    return;
  }

  const resourceName = resourcePath.split('/')[0];

  if (resourceName !== 'products') {
    console.error('Error: El recurso debe ser "products".');
    return;
  }

  try {
    let url = API_URL;
    let options = {};

    // 4. Implementación de cada funcionalidad
    if (method === 'GET') {
      const parts = resourcePath.split('/');
      if (parts.length > 1 && parts[1]) {
        const productId = parts[1];
        url = `${API_URL}/${productId}`;
        console.log(`Buscando producto con ID: ${productId}...`);
      } else {
        console.log('Obteniendo lista de todos los productos...');
      }
      options = { method: 'GET' };

    } else if (method === 'POST') {
      const title = args[2];
      const price = args[3];
      const category = args[4];

      if (!title || !price || !category) {
        console.error('Error: Faltan datos para crear el producto. Se requiere <title> <price> <category>.');
        return;
      }

      console.log('Creando nuevo producto...');
      const newProductData = {
        title: title,
        price: parseFloat(price),
        category: category,
        description: 'Descripción por defecto',
        image: 'https://i.pravatar.cc'
      };

      options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProductData)
      };

    } else if (method === 'DELETE') {
      const parts = resourcePath.split('/');
      if (parts.length > 1 && parts[1]) {
        const productId = parts[1];
        url = `${API_URL}/${productId}`;
        console.log(`Eliminando producto con ID: ${productId}...`);
        options = { method: 'DELETE' };
      } else {
        console.error('Error: Se requiere un ID para eliminar un producto. Ejemplo: products/7');
        return;
      }

    } else {
      console.error(`Error: Método HTTP no soportado: ${method}.`);
      return;
    }

    // 5. Ejecutamos la petición asíncrona con fetch
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Resultado de la operación:');
    console.log(data);

  } catch (error) {
    console.error('❌ Ocurrió un error inesperado:', error.message);
  }
}

// 6. Ejecutamos la función
runCommand();
