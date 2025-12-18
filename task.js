const input1 = 121; // true
const input2 = -121; // false
const input3 = 10; // false

const isPalindromeNumber = function (x) {
    if (x < 0) return false;
    if (x % 10 === 0) return false;
    if (x < 10) return true;

    let rev = 0;

    while (x > rev) {
        console.log(x, rev);
        rev *= 10;
        rev += x % 10;
        x = Math.trunc(x / 10);
    }

    console.log(x, rev);

    return x === rev || x === Math.trunc(rev / 10);
}

console.log(isPalindromeNumber(input1))
console.log(isPalindromeNumber(input2))
console.log(isPalindromeNumber(input3))