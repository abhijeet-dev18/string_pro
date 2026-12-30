function getFirstWord(sentence){
    let FirstWord = "";
    for(let i= 0 ; i < sentence.length ; i++){
        if(sentence[i] === " ") 
            break;
        FirstWord += sentence[i];
    }
    return FirstWord;
}
console.log(getFirstWord("Hello world!"));
