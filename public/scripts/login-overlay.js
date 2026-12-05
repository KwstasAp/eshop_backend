const loginRegisterContainer = document.querySelector(".login-register-container");
const overlayRegisterBtn = document.querySelector(".show-register-form-btn");
const overlayLoginBtn = document.querySelector(".show-login-form-btn");
const forgotPasswBtn = document.querySelector("#forgot-password-btn");
const closeForgotPopup = document.querySelector("#close-forgot-popup");
const forgotPopup = document.querySelector("#forgot-password-popup");

overlayLoginBtn.addEventListener("click", () =>{
    loginRegisterContainer.classList.remove("register-active");
});

overlayRegisterBtn.addEventListener("click", () =>{
    loginRegisterContainer.classList.add("register-active");
});

forgotPasswBtn.addEventListener("click", () =>{
    forgotPopup.showModal();
});

closeForgotPopup.addEventListener("click", () =>{
    forgotPopup.close();
});