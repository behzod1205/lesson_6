function task4(num){
    let total = 0
    // let i = 0
    // let str = String(num)

    // do{
    //     total += Number(str[i]) 
    //     i++;
    // }while(i < str.length);
    

    do {
        total += num % 10
        num = Math.floor(num/10)
    } while (num > 0)

    if (!(total % 2)){
        return "Juft"
    }else{
        return "Toq"
    }
}

console.log(task4(4563))