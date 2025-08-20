function task12(num){
    for (let i = 1; i < num; i++){
        let row = ""
        for (let j =1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }
}

task12(5)