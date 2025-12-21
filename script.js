


let emailInput = document.querySelector("#email")
let PassInout = document.querySelector("#password")
let form = document.querySelector("form")
let mess = document.querySelector("#message")
let  second = document.querySelector("#second")
let third = document.querySelector("#forth")

form.addEventListener("submit" , (det) => {
  det.preventDefault()
let pass= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
let email = /^[\w.-]+@[\w.-]+\.\w{2,4}$/

    second.textContent = ""
    third.textContent = ""


let isValid = true
  let man = email.test(emailInput.value);
  if(man) {
    second.style.display = "none"
    isValid = true
   
      
    
  } else {
    second.style.display = "block"
    second.textContent = "Please enter correct email"
    isValid = false
  }

  let man2 = pass.test(PassInout.value)
   if(man2) {
     third.style.display = "none"
     isValid = true
     
  } else {
    third.style.display = "block"
    third.textContent = "The Password is InCorrect"
    isValid = false
    
    
  }



  if(isValid) {
    mess.textContent = "EveryThing is Correct"
  }

})

