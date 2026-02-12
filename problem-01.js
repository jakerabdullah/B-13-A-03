function newPrice(currentPrice,discount){
    if(typeof currentPrice !== 'number'|| (discount>100||discount<0) ||typeof discount !=='number'){
        return 'Invalid';
    }

    const mainValue = currentPrice;
    const discountValue = discount/100;
    const totalDiscount = mainValue*discountValue;

    const newValue = mainValue - totalDiscount;
    return newValue.toFixed(3);
}
const new_price = newPrice(1500,20);
console.log(new_price);