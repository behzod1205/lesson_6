const sum = (num) => {

    let total = 1

    do {
        total *= (num % 10)
        num = Math.floor(num/10)
    } while (num > 0)

    return total
}

console.log(sum(234))