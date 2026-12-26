//Given an integer x, return true if x is a palindrome, and false otherwise
// Input: x = 121;
// Output: true;
// Explanation: 121 reads as 121 from left to right and from right to left.;

// Input: x = 10;
// Output: false;
// Explanation: Reads 01 from right to left.Therefore it is not a palindrome.;

function palindrome ( x: number ): boolean
{
    if ( x < 0 )
    {
        return false;
    }
    if ( x % 10 === 0 && x != 0 )
    {
        return false;
    }
    let p = 0, original = x;
    while ( x > 0 )
    {
        let temp = x % 10;
        x = Math.trunc( x / 10 );
        p = p * 10 + temp;
    }
    if ( original === p )
    {
        return true;
    } else
        return false;
}

console.log( palindrome( 123 ) );