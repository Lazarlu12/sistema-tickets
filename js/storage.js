/**
 * Inicializa el LocalStorage. 
 * Si está vacío, hace un fetch al seed.json para poblarlo por primera vez.
 */
export const initStorage = async () => {
    // Verificamos si ya existen las colecciones en localStorage
    if (!localStorage.getItem('users') || !localStorage.getItem('technicians') || !localStorage.getItem('tickets')) {
        try {
            // El fetch es asíncrono, esperamos la respuesta del archivo estático
            const response = await fetch('./data/seed.json');
            if (!response.ok) throw new Error('Error cargando el archivo JSON');
            
            const data = await response.json();
            
            // Persistimos los arrays convirtiendo los objetos JS a strings JSON
            localStorage.setItem('users', JSON.stringify(data.users));
            localStorage.setItem('technicians', JSON.stringify(data.technicians));
            localStorage.setItem('tickets', JSON.stringify(data.tickets));
            
            console.log('Base de datos inicializada desde seed.json');
        } catch (error) {
            console.error('Fallo al inicializar datos:', error);
        }
    }
};

/**
 * Helpers genéricos para interactuar con localStorage de forma más limpia
 */
export const getData = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

export const saveData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};