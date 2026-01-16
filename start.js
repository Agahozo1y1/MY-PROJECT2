let amount = 400;
let discount = 0;
    if (amount > 100){
        discount = amount * 0.1;
    }
    else if (amount > 200){
        discount = amount * 0.2;
    }
let totalbill = amount - discount;
console.log("original price: $" , amount)
console.log("discount: $" ,discount)
console.log("amount: $" ,totalbill)