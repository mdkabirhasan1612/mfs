document.addEventListener('DOMContentLoaded', () => {
  let phoneNumberInput = document.getElementById("phoneNumber");
  let passwordInput = document.getElementById("password");
  let logIn = document.getElementById("logIn");
  const CORRECT_MOBILE = '01864422272';
  const CORRECT_PIN = '1234';
  if (logIn) {
      logIn.addEventListener("click", () => {
        let phoneNumber = phoneNumberInput.value.trim(); 
        let password = passwordInput.value.trim();
        if (phoneNumber === CORRECT_MOBILE && password === CORRECT_PIN) {
          alert("You can login");
          
          phoneNumberInput.value = ""; 
          passwordInput.value = "";
          
        } else {
          alert("Pin is incorrect"); 
          phoneNumberInput.value = ""; 
          passwordInput.value = "";
        }
      });
  }
});