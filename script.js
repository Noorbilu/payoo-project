// login-btn
document.getElementById('login-btn')
.addEventListener('click', function(e){
    e.preventDefault()
    const mobileNumber = 01752939954
    const pinNumber = 2002
    const mobileNumberValue = document.getElementById('phn-num').value
    const mobileNumberValueConverted = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById('pin-num').value
    const pinNumberValueConverted = parseInt(pinNumberValue)

    console.log(mobileNumberValueConverted, pinNumberValueConverted)
    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
        window.location.href="./home.html"
    }else{
        alert("Invalid credentials") 
    }
})  