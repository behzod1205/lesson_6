function checkDigitSum(num){

    let total = 0
    
    do {
        total += num % 10
        num = Math.floor(num/10)
    } while (num > 0)
    
    if (total <= 10){
        console.log("Little")
    }else if(total <= 20){
        console.log("Avarage")
    }else{
        console.log("Big")
    }
}

checkDigitSum(43)