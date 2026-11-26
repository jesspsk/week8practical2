let imdb;
let review;

async function setup(){
    imdb = await loadStrings("assets/imdb_labelled.txt")
    createCanvas(400, 400)
}

function draw(){
    background(0);
}

function keyPressed(){
    n = round(random(1, imdb.length))
    review = imdb[n].split("\t")
    if (review[1] === 1){
        fill(0, 255, 0)
    } else {
        fill(255, 0, 0)
    }
    text(review[0], 20, 10, width, height)
    console.log(review[0])
}