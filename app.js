const btn = document.getElementById('counterBtn');
let count = 0;

btn.addEventListener('click', function() {
  count++;
  btn.textContent = `Нажать (${count})`;
});