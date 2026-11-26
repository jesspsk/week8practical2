let hamlet;
let words = [];

async function setup(){
    hamlet = await loadStrings("assets/hamlet.txt")
    createCanvas(400, 400)
}


function getWords(stringsArray){
    return stringsArray.split(".");
}

words = getWords(hamlet)
console.log(words.length)