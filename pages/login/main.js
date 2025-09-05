function initAuthForm(type) {
  const form = document.getElementById(type + 'Form');
  if (!form) return;

  const email = document.getElementById('email');
  const username = document.getElementById('username');
  const pwd = document.getElementById('password');
  const confirm = document.getElementById('confirm');
  const submitBtn = form.querySelector('button[type="submit"]');

  const emailHint = document.getElementById('email-hint');
  const pwdHint = document.getElementById('pwd-hint');
  const confirmHint = document.getElementById('confirm-hint');
  const caps = document.getElementById('caps');

  const togglePwd = document.getElementById('togglePwd');
  const eyeOpen = document.getElementById('eyeOpen');
  const eyeClosed = document.getElementById('eyeClosed');

  function validate() {
    let emailOk = true, pwdOk = true, confirmOk = true, userOk = true;

    if (email) {
      emailOk = email.value.trim().length > 0 && email.checkValidity();
      if (emailHint) emailHint.textContent = email.value && !email.checkValidity() ? 'Введите корректный email' : '';
    }

    if (username) {
      userOk = username.value.trim().length >= 3;
    }

    if (pwd) {
      pwdOk = pwd.value.length >= 6;
      if (pwdHint) pwdHint.textContent = pwd.value && pwd.value.length < 6 ? 'Минимум 6 символов' : '';
    }

    if (confirm) {
      confirmOk = confirm.value === pwd.value && pwdOk;
      if (confirmHint) confirmHint.textContent = confirm.value && confirm.value !== pwd.value ? 'Пароли не совпадают' : '';
    }

    submitBtn.disabled = !(emailOk && pwdOk && userOk && confirmOk);
  }

  if (email) email.addEventListener('input', validate);
  if (username) username.addEventListener('input', validate);
  if (pwd) pwd.addEventListener('input', validate);
  if (confirm) confirm.addEventListener('input', validate);

  // CapsLock
  if (pwd && caps) {
    ['keydown','keyup'].forEach(ev => {
      pwd.addEventListener(ev, (e) => {
        const on = e.getModifierState && e.getModifierState('CapsLock');
        caps.classList.toggle('hidden', !on);
      });
    });
  }

  // Toggle password
  if (togglePwd && pwd) {
    togglePwd.addEventListener('click', () => {
      const show = pwd.type === 'password';
      pwd.type = show ? 'text' : 'password';
      togglePwd.setAttribute('aria-pressed', String(show));
      eyeOpen.style.display = show ? 'none' : 'inline';
      eyeClosed.style.display = show ? 'inline' : 'none';
      pwd.focus({preventScroll:true});
    });
  }

  // Autofocus
  window.addEventListener('DOMContentLoaded', () => {
    if (email) email.focus();
    validate();
  });

  // Submit demo
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.classList.add('loading');
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      alert(type + " form submitted!");
    }, 1200);
  });
}

// Инициализация обеих форм
initAuthForm('login');
initAuthForm('signup');
