function openBook(bookText, readerCallback){
    let array = bookText.split(' ');
    let returnedResult = [];
    for(let item of array){
        // console.log(item)
        // console.log(readerCallback(item))
    returnedResult.push(readerCallback(item));
    };
    return returnedResult.join(' ')
};
const ancientText = "Луна светит над спящим городом а ветер поет в темных улицах";

function callBack (word){
  return word + '...'
};

console.log(openBook(ancientText, callBack))