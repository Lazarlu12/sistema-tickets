import { getData, saveData } from './storage.js';
import { validateForm, resetFormValidation } from './ui.js';

// Elementos del DOM
const formUser = document.getElementById('form-user');
const tableUsersBody = document.querySelector('#table-users tbody');

// Función principal de inicialización
export const initUsers = () => {
    renderUsers();
    
    // Listener para el formulario
    formUser.addEventListener('submit', handleUserSubmit);
    
    // Delegación de eventos para los botones generados dinámicamente en la tabla
    // En lugar de añadir un EventListener a cada botón (lo cual consume memoria), 
    // escuchamos clics en el tbody y detectamos si el elemento clickeado es un botón.
    tableUsersBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
            // Obtenemos el ID del atributo data-id que inyectamos en el HTML
            const userId = e.target.dataset.id;
            deleteUser(userId);
        }
    });
};

const renderUsers = () => {
    const users = getData('users');
    tableUsersBody.innerHTML = ''; // Limpiar tabla antes de renderizar

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.department}</td>
            <td>
                <button class="btn btn-danger btn-delete" data-id="${user.id}">Eliminar</button>
            </td>
        `;
        tableUsersBody.appendChild(tr);
    });
};

const handleUserSubmit = (e) => {
    e.preventDefault();

    if (!validateForm(formUser)) return;

    // Generador simple de ID único basado en el timestamp actual convertido a base 36
    const newId = 'U-' + Date.now().toString(36).toUpperCase();

    const newUser = {
        id: newId,
        name: document.getElementById('user-name').value.trim(),
        email: document.getElementById('user-email').value.trim(),
        department: document.getElementById('user-dept').value.trim()
    };

    const users = getData('users');
    users.push(newUser);
    saveData('users', users);

    resetFormValidation(formUser);
    renderUsers();
    
    // Despachamos un evento personalizado para que el módulo de tickets actualice sus <select>
    window.dispatchEvent(new Event('usersUpdated'));
};

const deleteUser = (id) => {
    if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
    
    let users = getData('users');
    // Filtramos el array conservando todos los usuarios que NO tengan el ID a eliminar
    users = users.filter(user => user.id !== id);
    saveData('users', users);
    
    renderUsers();
    window.dispatchEvent(new Event('usersUpdated'));
};