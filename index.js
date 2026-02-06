const email = document.getElementById('email');
const password = document.getElementById('password');
const nameInput = document.getElementById('name');

const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const nameError = document.getElementById('nameError');

const reviewEmail = document.getElementById('reviewEmail');
const reviewName = document.getElementById('reviewName');

const togglePassword = document.getElementById('togglePassword');
const avatar = document.getElementById('avatar');
const preview = document.getElementById('preview');


const steps = document.querySelectorAll('.step');
  const progress = document.querySelectorAll('.progress span');
  let currentStep = 0;

  const formData = {};

  const backBtn = document.getElementById('back');
  const nextBtn = document.getElementById('next');

  function showStep(index) {
    steps.forEach((step, i) => {
      step.setAttribute('aria-hidden', i !== index);
      progress[i].classList.toggle('active', i === index);
    });

steps[index].querySelector('input, button')?.focus();

    backBtn.disabled = index === 0;
    nextBtn.textContent = index === steps.length - 1 ? 'Submit' : 'Next';
  }

  function validateStep() {
    let valid = true;

    if (currentStep === 0) {
      if (!email.value) {
        emailError.textContent = 'Email required';
        valid = false;
      } else emailError.textContent = '';

      if (password.value.length < 6) {
        passwordError.textContent = 'Minimum 6 characters';
        valid = false;
      } else passwordError.textContent = '';
    }

    if (currentStep === 1) {
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Name required';
        valid = false;
      } else nameError.textContent = '';
    }

    return valid;
  }

nextBtn.addEventListener('click', () => {
  if (!validateStep()) return;

  formData.email = email.value;
formData.name = nameInput.value;
  if (currentStep === steps.length - 1) {
    alert('Form submitted successfully!');
    return;
  }

  if (currentStep === 1) {
    reviewEmail.textContent = formData.email;
    reviewName.textContent = formData.name;
  }

  currentStep++;
  showStep(currentStep);
});

  backBtn.addEventListener('click', () => {
    currentStep--;
    showStep(currentStep);
  });

  togglePassword.addEventListener('click', () => {
    const isHidden = password.type === 'password';
    password.type = isHidden ? 'text' : 'password';
    togglePassword.textContent = isHidden ? 'Hide Password' : 'Show Password';
  });

  avatar.addEventListener('change', () => {
    const file = avatar.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => preview.src = reader.result;
    reader.readAsDataURL(file);
  });

  showStep(currentStep);