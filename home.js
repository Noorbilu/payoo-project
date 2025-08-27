const pinNumber = 2002

document.getElementById("add-money-btn")
    .addEventListener("click", function (e) {
        e.preventDefault()
        console.log("add money btn clicked")
        const bank = document.getElementById("bank").value
        const bankAccount = document.getElementById("bank-account").value
        const amount = parseInt(document.getElementById("add-ammount").value)
        
        const pin = document.getElementById("pin-number").value
        const availableBalance = parseInt(document.getElementById("available-balance").innerText)
        
        console.log(availableBalance)

        if(bankAccount.length <11){
            alert("Please provide valid account number")
            return;
        }
        if(pin != pinNumber){
            alert("Please enter valid pin number")
            return;
        }

        const totalNewAvailableBalance = amount + availableBalance

        document.getElementById("available-balance").innerText = totalNewAvailableBalance
    })

    // cash out
    document.getElementById("withdraw-btn").addEventListener("click",function(e){
        e.preventDefault()
        const amount =parseInt (document.getElementById("withdraw-ammount").value)

        const availableBalance = parseInt(document.getElementById("available-balance").innerText)
        
        const totalNewAvailableBalance = availableBalance -amount 
        console.log(totalNewAvailableBalance)

        document.getElementById("available-balance").innerText = totalNewAvailableBalance

    })


    // toggling feature
    document.getElementById("add-btn").addEventListener("click",function(){
        document.getElementById("cash-out-parent").style.display = "none"
        document.getElementById("add-money-parent").style.display = "block"
    })
    document.getElementById("cashout-btn").addEventListener("click",function(){
        document.getElementById("add-money-parent").style.display = "none"
        document.getElementById("cash-out-parent").style.display = "block"
    })
