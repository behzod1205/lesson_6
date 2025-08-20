const task17 = function (num){
    let reverse = 0
    let kaskad = num

    while(kaskad > 0){
        let number = kaskad % 10
        reverse = reverse * 10 + number
        kaskad = Math.floor(kaskad / 10)
    }

    return reverse === num
}

console.log(task17(121))
console.log(task17(123))

// Palindrom son