function task3(number){
    let odd_numbers = []
    let n = 2

    while (n <= number){
        let prime = true
        let i = 2

        while (i < n){
            if (n % i === 0){
                prime = false
                break
            }
            i++
        }

        if(prime){
            odd_numbers.push(n)
        }
        n++
    }

    return odd_numbers
}

console.log(task3(20))