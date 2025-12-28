document.addEventListener('DOMContentLoaded', () => {
  
  const form = document.getElementById('signup-form');
  const usernameInput = document.getElementById('username');
  const fullnameInput = document.getElementById('fullname');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const submitBtn = document.getElementById('create-account-btn');

  
  const checkItems = document.querySelectorAll('.check-item');
  const strengthItem = checkItems[0];
  const noNameEmailItem = checkItems[1];
  const min8CharsItem = checkItems[2];
  const numberSymbolItem = checkItems[3];

  
  let successMessage = null;

  
  function showError(input, message) {
    clearError(input);
    const error = document.createElement('div');
    error.className = 'error-message';
    error.style.color = '#e74c3c';
    error.style.fontSize = '12px';
    error.style.marginTop = '6px';
    error.textContent = message;
    input.parentElement.appendChild(error);
    input.style.border = '2px solid #e74c3c';
  }

  function clearError(input) {
    const error = input.parentElement.querySelector('.error-message');
    if (error) error.remove();
  }

  function setTyping(input) {
    clearError(input);
    input.style.border = '2px solid #465ff1';
  }

  function setSuccess(input) {
    clearError(input);
    input.style.border = '2px solid #27ae60';
  }

  function resetInput(input) {
    clearError(input);
    input.style.border = '';
  }

  

  function validateUsernameLive() {
    const value = usernameInput.value.trim();
    const regex = /^[a-zA-Z0-9]{3,15}$/;

    if (value === '') {
      resetInput(usernameInput);
      return false;
    }


    if (usernameInput.style.border !== '2px solid #27ae60') {
      setTyping(usernameInput);
    }

    if (value.length < 3 || value.length > 15) {
      showError(usernameInput, 'Username must be between 3 and 15 characters');
      return false;
    }

    if (!regex.test(value)) {
      showError(usernameInput, 'Username can only contain letters and numbers');
      return false;
    }

    setSuccess(usernameInput);
    return true;
  }

  function validateFullnameLive() {
    const value = fullnameInput.value.trim();
    const regex = /^[a-zA-Z\s]+$/;

    if (value === '') {
      resetInput(fullnameInput);
      return false;
    }

    if (fullnameInput.style.border !== '2px solid #27ae60') {
      setTyping(fullnameInput);
    }

    if (!regex.test(value)) {
      showError(fullnameInput, 'Full name must contain only letters and spaces');
      return false;
    }

    const words = value.split(' ').filter(word => word.length > 0);
    if (words.length < 2) {
      showError(fullnameInput, 'Please enter your full name');
      return false;
    }

    setSuccess(fullnameInput);
    return true;
  }

  function validateEmailLive() {
    const value = emailInput.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === '') {
      resetInput(emailInput);
      return false;
    }

    if (emailInput.style.border !== '2px solid #27ae60') {
      setTyping(emailInput);
    }

    if (!regex.test(value)) {
      showError(emailInput, 'Please enter a valid email address');
      return false;
    }

    setSuccess(emailInput);
    return true;
  }

  function validatePasswordLive() {
    const password = passwordInput.value;
    const fullname = fullnameInput.value.trim().toLowerCase();
    const email = emailInput.value.trim().toLowerCase();
    const emailLocalPart = email.split('@')[0] || '';

    if (password === '') {
      resetInput(passwordInput);

      checkItems.forEach(item => item.querySelector('.check').classList.remove('valid'));
      strengthItem.querySelector('span:nth-child(2)').textContent = 'Password Strength: Weak';
      strengthItem.style.color = '#e74c3c';
      return false;
    }

  
    if (passwordInput.style.border !== '2px solid #27ae60') {
      setTyping(passwordInput);
    }

    let validCount = 0;

  
    if (password.length >= 8) {
      min8CharsItem.querySelector('.check').classList.add('valid');
      validCount++;
    } else {
      min8CharsItem.querySelector('.check').classList.remove('valid');
    }


    if (/[\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(password)) {
      numberSymbolItem.querySelector('.check').classList.add('valid');
      validCount++;
    } else {
      numberSymbolItem.querySelector('.check').classList.remove('valid');
    }


    const containsForbidden = password.toLowerCase().includes(fullname) ||
                              password.toLowerCase().includes(emailLocalPart);

    if (password.length >= 8 && !containsForbidden) {
      noNameEmailItem.querySelector('.check').classList.add('valid');
      validCount++;
    } else {
      noNameEmailItem.querySelector('.check').classList.remove('valid');
    }

    const strengthText = strengthItem.querySelector('span:nth-child(2)');
    const strengthCheck = strengthItem.querySelector('.check');

    if (validCount === 3) {
      strengthText.textContent = 'Password Strength: Strong';
      strengthItem.style.color = '#27ae60';
      strengthCheck.classList.add('valid');
      setSuccess(passwordInput);
      return true;
    } else {
      strengthText.textContent = 'Password Strength: Weak';
      strengthItem.style.color = '#e74c3c';
      strengthCheck.classList.remove('valid');
      showError(passwordInput, 'Password does not meet the requirements');
      return false;
    }
  }

  
  function updateSubmitButton() {
    const allValid = validateUsernameLive() && validateFullnameLive() && validateEmailLive() && validatePasswordLive();

    submitBtn.disabled = !allValid;
    submitBtn.style.opacity = allValid ? '1' : '0.6';
    submitBtn.style.cursor = allValid ? 'pointer' : 'not-allowed';
  }


 
  usernameInput.addEventListener('input', () => {
    validateUsernameLive();
    updateSubmitButton();
  });

  fullnameInput.addEventListener('input', () => {
    validateFullnameLive();
    validatePasswordLive();
    updateSubmitButton();
  });

  emailInput.addEventListener('input', () => {
    validateEmailLive();
    validatePasswordLive();
    updateSubmitButton();
  });

  passwordInput.addEventListener('input', () => {
    validatePasswordLive();
    updateSubmitButton();
  });

 
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.6';
  submitBtn.style.cursor = 'not-allowed';


  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateUsernameLive() && validateFullnameLive() && validateEmailLive() && validatePasswordLive()) {
     
      console.log('%c=== Form Submitted Successfully ===', 'color: #27ae60; font-weight: bold; font-size: 14px;');
      console.log('%cUsername:%c ' + usernameInput.value, 'font-weight: bold;', 'color: #333;');
      console.log('%cFull Name:%c ' + fullnameInput.value, 'font-weight: bold;', 'color: #333;');
      console.log('%cEmail:%c ' + emailInput.value, 'font-weight: bold;', 'color: #333;');
      console.log('%cPassword:%c ' + passwordInput.value, 'font-weight: bold;', 'color: #333;');

    
      if (successMessage) successMessage.remove();
      successMessage = document.createElement('div');
      successMessage.textContent = 'Account Created Successfully!';
      successMessage.style.color = '#27ae60';
      successMessage.style.fontSize = '14px';
      successMessage.style.fontWeight = '600';
      successMessage.style.marginTop = '20px';
      successMessage.style.textAlign = 'center';

      submitBtn.parentElement.appendChild(successMessage);

     
      form.reset();
      [usernameInput, fullnameInput, emailInput, passwordInput].forEach(resetInput);
      checkItems.forEach(item => item.querySelector('.check').classList.remove('valid'));
      strengthItem.querySelector('span:nth-child(2)').textContent = 'Password Strength: Weak';
      strengthItem.style.color = '#e74c3c';

      updateSubmitButton();
    }
  });
});