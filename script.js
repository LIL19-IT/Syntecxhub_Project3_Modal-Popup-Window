const overlay = document.getElementById('overlay');

function openModal() {
  document.getElementById('form-content').style.display = 'block';
  document.getElementById('success-state').style.display = 'none';
  overlay.classList.remove('closing');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.add('closing');
  setTimeout(() => {
    overlay.classList.remove('active', 'closing');
    document.body.style.overflow = '';
  }, 290);
}

function handleOverlayClick(e) {
  if (e.target === overlay) closeModal();
}

function submitForm() {
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!email || !message) {
    document.getElementById('email').focus();
    return;
  }
  document.getElementById('form-content').style.display = 'none';
  document.getElementById('success-state').style.display = 'flex';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
});