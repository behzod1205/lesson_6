const task16 = function(password){
    let len = password.length
    if (len < 8){
        console.log("Invalid Password")
    }else {
        console.log("Valid Password")
    }
}

task16("abcd1234")