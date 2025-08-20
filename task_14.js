function checkStringLength(str){
    let len = str.length
    if (!(len%2)){
        console.log("Even Length")
    }else{
        console.log("Odd Length")
    }
}

checkStringLength("hello")