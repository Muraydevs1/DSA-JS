// let fib = (n) => {
//     let arr = [0,1]

//     for(i = 2; i <= n; i++){
//         arr.push(arr[i-1] + arr[i-2])
//     }
    
//     console.log(arr);
    
// }

// fib(5)



const fib = (n) => {
    if (n<=1) return n;
    return fib(n-2) + fib(n-1)
} 

console.log(fib(3))



