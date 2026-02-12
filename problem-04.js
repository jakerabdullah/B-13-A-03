function gonoVote(array) {
        if(Array.isArray(array)===false){
            return 'Invalid';
        }
        
        let target1 = "ha";
        let countHa = 0;

        let target2 = "na";
        let countNa = 0;

        for(let i = 0; i<array.length; i++){
            const loopArr = array[i];
            if(loopArr===target1){
                countHa++;
            }
            else if(loopArr===target2){
                countNa++;
            }
        }
        
        if(countHa>countNa){
            return true;
        }
        else if(countHa===countNa){
            return "equal";
        }
        else{
            return false;
        }
}
const array = gonoVote(["ha", "na", "na"]);
console.log(array);
