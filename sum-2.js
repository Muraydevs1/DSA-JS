const sumTwo = (number, target) => {
    for(i = 0; i < number.length; i++){
        for(j = i+1; j<number.length; j++){
            if(number[i] + number[j] === target) return [i,j]
        }
    }
}

console.log(sumTwo([0,1,2,3,4], 6));
