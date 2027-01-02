

function divide ( dividend: number, divisor: number ): number
{
    const Max = 2147483647;
    const Min = -2147483648;
    if ( dividend === Min && divisor === -1 )
    {
        return Max;
    }
    const isNegative = ( dividend < 0 ) !== ( divisor < 0 );
    let a = Math.abs( dividend );
    let b = Math.abs( divisor );
    let total = 0;

    while ( a >= b )
    {
        let temp = b;
        let multiple = 1;
        while ( a >= temp + temp )
        {
            temp += temp;
            multiple += multiple;
        }
        a -= temp;
        total += multiple;
    }
    return isNegative ? -total : total;
}

let dividend = 87;
let divisor = 4;

console.log( divide( dividend, divisor ) );