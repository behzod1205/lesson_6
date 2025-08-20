function task1(number){
    let max_num = 0
    while (number > 0){
        let last = number % 10
        if (max_num < last){
        max_num = number % 10
        }
        number = parseInt(number / 10)
    }
    return max_num
}

console.log(task1(1283795));