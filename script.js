// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  const alertPlaceholder = document.getElementById('liveAlertPlaceholder');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      // Prevent the page from actually refreshing/submitting out
      event.preventDefault();

      // Check if alert already exists to prevent duplicates
      if (document.querySelector('.alert')) return;

      // Create the Bootstrap Dismissible Alert HTML structure
      const alertWrapper = document.createElement('div');
      alertWrapper.innerHTML = [
        '<div class="alert alert-success alert-dismissible fade show shadow-sm" role="alert">',
        '   <i class="bi bi-check-circle-fill me-2"></i>',
        '   <strong>Success!</strong> Your message has been sent successfully to the team.',
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
      ].join('');

      // Inject the alert into our placeholder div
      alertPlaceholder.append(alertWrapper);

      // Optional: Reset the form fields after submission
      contactForm.reset();
    });
  }
});