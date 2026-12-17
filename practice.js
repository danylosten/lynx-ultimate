const practiceForm = document.querySelector('#practice-form');
const experienceField = practiceForm.querySelector('#practice-experience');
const packageField = practiceForm.querySelector('#practice-package');

// Після HTML-валідації збираємо заявку в одне текстове поле Google Форми.
practiceForm.addEventListener('formdata', ({ formData }) => {
  const request = [
    `Name: ${formData.get('first_name')} ${formData.get('last_name')}`,
    `Email: ${formData.get('email')}`,
    `Experience: ${experienceField.selectedOptions[0].textContent}`,
    `Package: ${packageField.selectedOptions[0].textContent}`,
    `Contact consent: ${formData.has('contact_consent') ? 'Yes' : 'No'}`,
  ];

  const phone = formData.get('phone').trim();
  const message = formData.get('message').trim();
  if (phone) request.push(`Phone: ${phone}`);
  if (message) request.push(`Message: ${message}`);

  for (const name of [...formData.keys()]) formData.delete(name);
  formData.set('entry.756093551', request.join('\n'));
});

document.querySelectorAll('[data-package]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    packageField.value = link.dataset.package;
    packageField.focus();
  });
});

practiceForm.querySelector('button[type="submit"]').disabled = false;
