const menuBtn = document.querySelector('#menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('abierto');
});

const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
  document.body.classList.toggle('oscuro');
});

const form = document.querySelector('#form-contacto');
const email = document.querySelector('#email');
const errorEmail = document.querySelector('#error-email');

form.addEventListener('submit', (evento) => {
  if (!email.value.includes('@')) {
    errorEmail.textContent = 'Escribe un email válido';
    evento.preventDefault();
  } else {
    errorEmail.textContent = '';
  }
});