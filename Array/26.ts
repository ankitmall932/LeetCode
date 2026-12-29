

function removeDuplicate ( nums: number[] ): number
{
    let j = 1;
    for ( let i = 0; i < nums.length - 1; i++ )
    {
        if ( nums[ i ] !== nums[ i + 1 ] )
        {
            nums[ j ] = nums[ i + 1 ];
            j++;
        }
    }
    return j;
}

let nums = [ 0, 0, 1, 2, 3, 3, 3, 4 ];
console.log( removeDuplicate( nums ) );