const isPalindrome = (x)=>{
    return x < 0 ? 'false': x === +x.toString().split('').reverse().join('')
    console.log(x)
}

const res = isPalindrome(121)
console.log(res);
 