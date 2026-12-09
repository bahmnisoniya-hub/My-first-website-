const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  document.querySelector('#form-status').textContent =
    `Thanks, ${name}! This demo form is working locally. Connect a backend to receive messages.`;
  event.target.reset();
});

// Screenshot selection is a local preview only. No payment is verified or uploaded to a server.
const proofInput = document.querySelector('#payment-proof');
const proofPreview = document.querySelector('#proof-preview');
const previewImage = document.querySelector('#preview-image');
const fileName = document.querySelector('#file-name');
const submitProof = document.querySelector('#submit-proof');
const uploadStatus = document.querySelector('#upload-status');
let selectedProofUrl = null;
proofInput.addEventListener('change', () => {
  const file = proofInput.files && proofInput.files[0];
  uploadStatus.textContent = '';
  if (!file) { submitProof.disabled = true; proofPreview.hidden = true; return; }
  if (!file.type.startsWith('image/')) { uploadStatus.textContent = 'Please choose an image file.'; proofInput.value = ''; submitProof.disabled = true; return; }
  if (file.size > 8 * 1024 * 1024) { uploadStatus.textContent = 'Image must be smaller than 8 MB.'; proofInput.value = ''; submitProof.disabled = true; return; }
  if (selectedProofUrl) URL.revokeObjectURL(selectedProofUrl);
  selectedProofUrl = URL.createObjectURL(file);
  previewImage.src = selectedProofUrl;
  fileName.textContent = file.name;
  proofPreview.hidden = false;
  submitProof.disabled = false;
});
submitProof.addEventListener('click', () => {
  if (!proofInput.files || !proofInput.files[0]) return;
  uploadStatus.textContent = 'Screenshot selected on this device. No server upload or payment verification has happened yet.';
  submitProof.disabled = true;
  submitProof.textContent = 'Screenshot selected';
});
