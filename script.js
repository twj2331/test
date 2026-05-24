const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const toast = document.getElementById('toast');

function showToast(msg, type) {
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => { toast.className = 'toast'; }, 2500);
}

function setError(input, msg) {
  input.classList.add('error');
  input.nextElementSibling.textContent = msg;
}

function clearError(input) {
  input.classList.remove('error');
  input.nextElementSibling.textContent = '';
}

function validate() {
  let valid = true;

  if (!username.value.trim()) {
    setError(username, '请输入用户名');
    valid = false;
  } else {
    clearError(username);
  }

  if (!password.value) {
    setError(password, '请输入密码');
    valid = false;
  } else if (password.value.length < 6) {
    setError(password, '密码长度不能少于6位');
    valid = false;
  } else {
    clearError(password);
  }

  return valid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) return;

  const btn = form.querySelector('.btn-submit');
  btn.textContent = '登录中...';
  btn.disabled = true;

  setTimeout(() => {
    showToast('登录成功！欢迎回来', 'success');
    btn.textContent = '登 录';
    btn.disabled = false;
    form.reset();
  }, 1200);
});

username.addEventListener('input', () => clearError(username));
password.addEventListener('input', () => clearError(password));
