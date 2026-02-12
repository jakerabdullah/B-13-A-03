function finalScore (omr) {
        if(typeof omr !== 'object'){
            return 'Invalid';
        }
        else if((omr.right+omr.wrong+omr.skip)!== 100){
            return 'Invalid';
        }
        const r = 1;
        const w = -0.5;
        const s = 0;

        const rTotal = omr.right*r;
        const wTotal = omr.wrong*w;
        const sTotal = omr.skip*s;

        const total =rTotal+wTotal+sTotal;
        return Math.round(total);
}
const total = finalScore({ right: 67, wrong: 23, skip: 10});
console.log(total);