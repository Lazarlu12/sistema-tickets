import { initStorage } from './storage.js';
import { initUsers } from './users.js';
import { initTechnicians } from './technicians.js';
import { initTickets } from './tickets.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Inicializamos Storage (Espera al fetch si está vacío)
    await initStorage();

    // 2. Inicializamos los Módulos CRUD
    initUsers();
    initTechnicians();
    initTickets();

    // 3. Lógica del enrutador de vistas (Pestañas)
    const navButtons = document.querySelectorAll('.nav-btn');
    const viewSections = document.querySelectorAll('.view-section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            navButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const targetViewId = e.target.getAttribute('data-target');

            viewSections.forEach(section => {
                if (section.id === targetViewId) {
                    section.removeAttribute('hidden');
                } else {
                    section.setAttribute('hidden', '');
                }
            });
        });
    });
});