const form = document.querySelector('.newsletter-form');
const message = document.querySelector('.form-message');

if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');
    if (!emailInput || !emailInput.value.trim()) {
      message.textContent = 'Please enter a valid email address.';
      return;
    }

    message.textContent = `Thanks for subscribing, ${emailInput.value.trim()}!`;
    form.reset();
  });
}
