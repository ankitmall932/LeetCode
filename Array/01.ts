//You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
//Input:
// const nums: number[] = [ 2, 7, 11, 15 ];
// const target: number = 9;
// Output: [ 0, 1 ]

function twoSum ( nums: number[], target: number ): number[]
{
    for ( let i = 0; i < nums.length; i++ )
    {
        for ( let j = i + 1; j < nums.length; j++ )
        {
            if ( nums[ i ] + nums[ j ] === target )
                return [ i, j ];
        }
    }
    return [];
}

const nums = [ 2, 3, 4, 5, 6 ];
const target = 9;
console.log( twoSum( nums, target ) );