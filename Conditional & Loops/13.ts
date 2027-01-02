

function romanToInt ( s: string ): number
{
    let total = 0;
    for ( let i = 0; i < s.length; i++ )
    {
        const current = getValue( s[ i ] );
        const next = i + 1 < s.length ? getValue( s[ i + 1 ] ) : 0;
        if ( current < next )
        {
            total -= current;
        } else
        {
            total += current;
        }
    }
    return total;
}

function getValue ( ch: string ): number
{
    if ( ch === 'I' ) return 1;
    else if ( ch === 'V' ) return 5;
    else if ( ch === 'X' ) return 10;
    else if ( ch === 'L' ) return 50;
    else if ( ch === 'C' ) return 100;
    else if ( ch === 'D' ) return 500;
    else if ( ch === 'M' ) return 1000;
    return 0;
}

let s = 'MCMXCIV';
console.log( romanToInt( s ) );