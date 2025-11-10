document.addEventListener('DOMContentLoaded', function() {
   const form = document.getElementById('loginForm');
   const loginPage = document.getElementById('loginPage');
   const dashboardPage = document.getElementById('dashboardPage');
   const loginerror = document.getElementById('loginerror');
   const toggleMode = document.getElementById('toggleMode');

   form.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    if( username === 'makecodelit@gmail.com' && password === 'ilovecoding123') {
        loginerror.style.display = 'none'; 
        loginPage.remove();
        dashboardPage.style.display = 'block';
        dashboardPage.classList.add('vh-100');
    }else{
        loginerror.style.display = 'block';
    }
   });

   toggleMode.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
   });
});