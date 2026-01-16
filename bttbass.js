const maxProfit =(price)=>{
    let globalProfit = 0;

    for(i=0; i<price.length; i++){
        for(j=i+1; j<price.length; j++){
            let profit = price[j] - price[i];
            if(profit > globalProfit){
                globalProfit = profit;
            }
        }
    }

    return globalProfit;
}

console.log(maxProfit([7,1,5,3,6,4]));