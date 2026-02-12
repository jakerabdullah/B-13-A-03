function  analyzeText(str) {
    if(typeof str !=='string'|| str === ""){
            return 'Invalid';
        }
     const sent = str.split(' ');
     let longWords = sent[0];
     for(let i = 0; i<sent.length;i++){
          if(sent[i].length > longWords.length){
            longWords = sent[i];
          }
     }
    
    let token = 0;
    for(let i =0; i<str.length; i++){
    if(str[i] !== " "){
        token++;
        }
    }

     return {longwords:longWords,token:token};
     
}
const str = analyzeText("");
console.log(str);