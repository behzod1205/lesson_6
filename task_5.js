function task5(num){
    const fb = [0, 1]
    let index = 2
    let fib = 0
    do{
        fib = fb[index - 1] + fb[index - 2]
        if (fib > num){
            break
        }else{
            fb.push(fib)
        }
        index++
    }while(true)

    return fb
}

console.log(task5(10));