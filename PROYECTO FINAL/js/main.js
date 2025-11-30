// main.js
document.addEventListener('DOMContentLoaded', function() {
  // Año en footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Open modal buttons
  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = btn.dataset.modalTarget;
      const el = document.getElementById(target || btn.getAttribute('data-target') || btn.dataset.target);
      if (el) el.classList.remove('hidden');
      if (el) el.classList.add('flex');
    });
  });

  // Close modal buttons
  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = btn.closest('[id]');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      } else {
        // fallback: hide its parent modal
        const parent = btn.closest('.fixed');
        if (parent) { parent.classList.add('hidden'); parent.classList.remove('flex'); }
      }
    });
  });

  // Hide modal by clicking backdrop
  document.querySelectorAll('.fixed').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  });

  // Simple form validation (simulado, visual)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = [...form.querySelectorAll('[required]')];
      fields.forEach(f => {
        const err = form.querySelector(`[data-error-for="${f.name}"]`);
        if (!f.value.trim()) {
          valid = false;
          if (err) err.classList.remove('hidden');
          f.classList.add('border-red-500');
        } else {
          if (err) err.classList.add('hidden');
          f.classList.remove('border-red-500');
        }
        if (f.type === 'email' && f.value) {
          const ok = /\S+@\S+\.\S+/.test(f.value);
          if (!ok) { valid = false; if (err) { err.textContent = 'Correo inválido.'; err.classList.remove('hidden'); } f.classList.add('border-red-500'); }
        }
      });

      if (valid) {
        // Aquí podrías hacer fetch a un endpoint, o simular envío
        const success = document.getElementById('form-success');
        if (success) { success.classList.remove('hidden'); setTimeout(()=> success.classList.add('hidden'), 4000); }
        form.reset();
      }
    });
  }

});
