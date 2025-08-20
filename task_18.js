const avg = function (arr){

    let result = 0
    let n = arr.length

    for (let i = 0; i < n; i++){
        result += arr[i]
    }

    return result / n
}


let arr = [10, 20, 30, 40]

console.log(avg(arr))