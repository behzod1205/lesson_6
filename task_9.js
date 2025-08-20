function task9(num){
    let total = 0
    // for (let i = 1; i < num; i++){
    //     if(!(i%3) && !(i%5)){
    //         total += i
    //     }
    // }

    for (let i = 1; i < num; i++){
        if(!(i%3) || !(i%5)){
            total += i
        }
    }

    return total
}

console.log(task9(15))