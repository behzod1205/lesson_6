const longest_word = (str) => {

    let words = str.split(" ")
    let longest = ""

    for (let word of words){
        word = word.replace(/['‘’]/g, "")
        if (word.length > longest.length){
            longest = word
        }
    }

    return longest
}

let str = "Men JavaScriptni o'rganayapman"

console.log(longest_word(str))