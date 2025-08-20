function task7(num) {
    for (let i = 1; i <= num; i++) {
        let str = String(i)
        let pow = str.length
        let total = 0

        for (let el of str) {
            total += Number(el) ** pow
        }

        if (total === i) {
            console.log(i);
        }
    }
}

task7(500)