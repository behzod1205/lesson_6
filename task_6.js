function task4(num) {
    let count = 0;

    do {
        num = Math.floor(num / 10)
        count++
    } while (num > 0);

    return count;
}

console.log(task4(4563))