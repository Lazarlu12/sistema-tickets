import { getData, saveData } from './storage.js';
import { validateForm, resetFormValidation, openModal, closeModal } from './ui.js';

const formTicket = document.getElementById('form-ticket');
const tableTicketsBody = document.querySelector('#table-tickets tbody');
const selectUser = document.getElementById('ticket-user');
const selectTech = document.getElementById('ticket-tech');

export const initTickets = () => {
    populateSelects();
    renderTickets();
    
    formTicket.addEventListener('submit', handleTicketSubmit);
    
    // Escuchamos eventos personalizados disparados por otros módulos para mantener sincronizados los <select>
    window.addEventListener('usersUpdated', populateSelects);
    window.addEventListener('techsUpdated', populateSelects);

    tableTicketsBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
            deleteTicket(e.target.dataset.id);
        } else if (e.target.classList.contains('btn-edit')) {
            openEditModal(e.target.dataset.id);
        }
    });
};

/**
 * Carga los selectores (dropdowns) leyendo los arrays de usuarios y técnicos
 */
const populateSelects = () => {
    const users = getData('users');
    const techs = getData('technicians');

    selectUser.innerHTML = '<option value="">Seleccione Usuario...</option>';
    users.forEach(u => selectUser.innerHTML += `<option value="${u.id}">${u.name} (${u.department})</option>`);

    selectTech.innerHTML = '<option value="">Seleccione Técnico...</option>';
    techs.forEach(t => selectTech.innerHTML += `<option value="${t.id}">${t.name} - ${t.specialty}</option>`);
};

const renderTickets = () => {
    const tickets = getData('tickets');
    tableTicketsBody.innerHTML = '';

    tickets.forEach(ticket => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${ticket.id}</strong></td>
            <td>${ticket.title}</td>
            <td><span class="status-badge ${ticket.status.replace(/\s+/g, '-').toLowerCase()}">${ticket.status}</span></td>
            <td>${ticket.category}</td>
            <td>
                <button class="btn btn-warning btn-edit" data-id="${ticket.id}">Editar</button>
                <button class="btn btn-danger btn-delete" data-id="${ticket.id}">Borrar</button>
            </td>
        `;
        tableTicketsBody.appendChild(tr);
    });
};

const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!validateForm(formTicket)) return;

    const newTicket = {
        id: 'TK-' + Date.now().toString(36).toUpperCase().slice(-6),
        title: document.getElementById('ticket-title').value.trim(),
        description: document.getElementById('ticket-desc').value.trim(),
        category: document.getElementById('ticket-category').value,
        status: document.getElementById('ticket-status').value,
        userId: document.getElementById('ticket-user').value,
        techId: document.getElementById('ticket-tech').value
    };

    const tickets = getData('tickets');
    tickets.push(newTicket);
    saveData('tickets', tickets);

    resetFormValidation(formTicket);
    renderTickets();
};

const deleteTicket = (id) => {
    if (!confirm('¿Eliminar este ticket permanentemente?')) return;
    let tickets = getData('tickets');
    tickets = tickets.filter(t => t.id !== id);
    saveData('tickets', tickets);
    renderTickets();
};

/**
 * Lógica de Edición: Busca el ticket, inyecta su data en el formulario del modal
 * y sobreescribe el evento onsubmit para guardar los cambios.
 */
const openEditModal = (id) => {
    const tickets = getData('tickets');
    const ticketToEdit = tickets.find(t => t.id === id);
    if (!ticketToEdit) return;

    const formEdit = document.getElementById('form-edit');
    
    // Inyectamos dinámicamente los campos necesarios para la edición
    formEdit.innerHTML = `
        <div class="form-group">
            <label>Estado del Ticket</label>
            <select id="edit-status" required>
                <option value="Abierto" ${ticketToEdit.status === 'Abierto' ? 'selected' : ''}>Abierto</option>
                <option value="En Progreso" ${ticketToEdit.status === 'En Progreso' ? 'selected' : ''}>En Progreso</option>
                <option value="Resuelto" ${ticketToEdit.status === 'Resuelto' ? 'selected' : ''}>Resuelto</option>
            </select>
        </div>
    `;

    openModal();

    // Usamos onsubmit en lugar de addEventListener para asegurar que 
    // reemplazamos cualquier listener de edición anterior que haya quedado en memoria.
    formEdit.onsubmit = (e) => {
        e.preventDefault();
        
        // Actualizamos por referencia en el array
        const updatedStatus = document.getElementById('edit-status').value;
        const index = tickets.findIndex(t => t.id === id);
        
        if (index !== -1) {
            tickets[index].status = updatedStatus;
            saveData('tickets', tickets);
            renderTickets();
            closeModal();
        }
    };
};