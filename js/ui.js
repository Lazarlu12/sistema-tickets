// Manejo del elemento <dialog> nativo de HTML5
const editModal = document.getElementById('edit-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnCancelModal = document.getElementById('btn-cancel-modal');

/**
 * Muestra el modal nativo utilizando su método incorporado showModal()
 */
export const openModal = () => {
    editModal.showModal();
};

/**
 * Cierra el modal
 */
export const closeModal = () => {
    editModal.close();
    // Limpiamos el formulario inyectado al cerrar para evitar datos huérfanos
    document.getElementById('form-edit').innerHTML = ''; 
};

// Listeners globales para cerrar el modal
btnCloseModal.addEventListener('click', closeModal);
btnCancelModal.addEventListener('click', closeModal);

/**
 * Función genérica para validar formularios HTML5.
 * Añade la clase 'was-validated' para activar los estilos CSS (bordes rojos).
 * @param {HTMLFormElement} formElement 
 * @returns {boolean} true si es válido, false si hay errores
 */
export const validateForm = (formElement) => {
    formElement.classList.add('was-validated');
    return formElement.checkValidity();
};

/**
 * Resetea el estado visual de validación de un formulario
 */
export const resetFormValidation = (formElement) => {
    formElement.classList.remove('was-validated');
    formElement.reset();
};