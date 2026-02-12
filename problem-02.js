
function validOtp(otp) {
        if(typeof otp !=='string'){
            return 'Invalid';
        }
        else if(otp.startsWith('ph-')&&otp.length===8){
            return true;
        }
        else{
            return false;
        }
}
const code = validOtp('ab-45677');
console.log(code);