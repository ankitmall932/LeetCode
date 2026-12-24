// 7. Reverse Integer;
// Given a signed 32 - bit integer x, return x with its digits reversed.If reversing x causes the value to go outside the signed 32 - bit integer range[ -231, 231 - 1 ], then return 0.
// Assume the environment does not allow you to store 64 - bit integers( signed or unsigned ).

// Input: x = 123;
// Output: 321

let x: number = 8489567;

function reverse ( x: number ): number
{
    let rev: number = 0;
    const Max: number = 2147483647;
    const Min: number = -2147483648;

    while ( x !== 0 )
    {
        let lastDigit: number = x % 10;
        x = Math.trunc( x / 10 );
        if ( rev > Math.trunc( Max / 10 ) || rev === Math.trunc( Max / 10 ) && lastDigit > 7 )
        {
            return 0;
        }
        if ( rev < Math.trunc( Min / 10 ) || rev === Math.trunc( Min / 10 ) && ( lastDigit < -8 ) )
        {
            return 0;
        }
        rev = rev * 10 + lastDigit;
    }
    console.log( rev );
    return rev;
}
reverse( x );