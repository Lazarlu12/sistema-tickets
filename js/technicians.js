import { getData, saveData } from './storage.js';
import { validateForm, resetFormValidation } from './ui.js';

const formTech = document.getElementById('form-tech');
const tableTechsBody = document.querySelector('#table-technicians tbody');

export const initTechnicians = () => {
    renderTechnicians();
    
    formTech.addEventListener('submit', handleTechSubmit);
    
    tableTechsBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
            const techId = e.target.dataset.id;
            deleteTech(techId);
        }
    });
};

const renderTechnicians = () => {
    const techs = getData('technicians');
    tableTechsBody.innerHTML = '';

    techs.forEach(tech => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${tech.id}</td>
            <td>${tech.name}</td>
            <td>${tech.specialty}</td>
            <td><span class="badge ${tech.priority.toLowerCase()}">${tech.priority}</span></td>
            <td>
                <button class="btn btn-danger btn-delete" data-id="${tech.id}">Eliminar</button>
            </td>
        `;
        tableTechsBody.appendChild(tr);
    });
};

const handleTechSubmit = (e) => {
    e.preventDefault();

    if (!validateForm(formTech)) return;

    const newId = 'T-' + Date.now().toString(36).toUpperCase();

    const newTech = {
        id: newId,
        name: document.getElementById('tech-name').value.trim(),
        specialty: document.getElementById('tech-spec').value.trim(),
        priority: document.getElementById('tech-priority').value
    };

    const techs = getData('technicians');
    techs.push(newTech);
    saveData('technicians', techs);

    resetFormValidation(formTech);
    renderTechnicians();
    
    window.dispatchEvent(new Event('techsUpdated'));
};

const deleteTech = (id) => {
    if (!confirm('¿Seguro que deseas eliminar este técnico?')) return;
    
    let techs = getData('technicians');
    techs = techs.filter(tech => tech.id !== id);
    saveData('technicians', techs);
    
    renderTechnicians();
    window.dispatchEvent(new Event('techsUpdated'));
};