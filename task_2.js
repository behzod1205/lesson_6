function task2(number){
    let binary = ""
    while (number > 0){
        let num = number % 2
        binary = num + binary
        number = parseInt(number / 2)
    }
    return Number(binary)
}



console.log(task2(12))