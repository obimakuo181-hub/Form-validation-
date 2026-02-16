let nameError = document.getElementById("name-error");
let phoneError = document.getElementById("phone-error");
let emailError = document.getElementById("email-error");
let messageError = document.getElementById("message-error");
let submitError = document.getElementById("submit-error");

function validateName(){
  var name = document.getElementById("contact-name").value;
  if(name.length == 0){
    nameError.innerHTML = 'Name is required';
    return false;
  }
  if(!name.match(/^[A-Za-z]+\s{1}[A-Za-z]+$/)){
      nameError.innerHTML = 'write full name';
      return false;
  }
  nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

function validatePhone(){
  var phone = document.getElementById("contact-phone").value;

  if(phone.length == 0){
    phoneError.innerHTML = 'phone should be 10 digits';
    return false;
  }
   if(!phone.match(/^[0-9]{11}$/)){
    phoneError.innerHTML = 'Only digits please';
    return false;
   }
   phoneError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
   return true;
  }

 function validateEmail(){
  var email = document.getElementById("contact-email").value;

  if(email.length == 0){
    emailError.innerHTML = "Email is required";
    return false;
  }

  if(!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)){
    emailError.innerHTML = "Enter a valid email";
    return false;
  }

  emailError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}
function validateMessage(){
  var message = document.getElementById("contact-message").value;
  var required = 30;
  var left = required - message.length;

  if(left > 0){
    messageError.innerHTML = left + " more characters required";
    return false;
  }

  messageError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}
function validateForm(){
  if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
    submitError.style.display = 'block'
    submitError.innerHTML = 'please fix error to submit';
    setTimeout(function (){submitError.style.display = 'none'}, 3000);
    return false;
  }
}