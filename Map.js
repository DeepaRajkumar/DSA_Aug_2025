//input: nums = [2, 7, 11, 15]
//target: 9 
//output: [0, 1]  (because nums[0] + nums[1] = 2 + 7 = 9)

function TwoSum(arr, target) {
    let NewMap = new Map();
    for (let i = 0; i < arr.length; i++) {
        let complement = target - arr[i];
        if (NewMap.has(complement)) {
            return [NewMap.get(complement), i]
        }

        NewMap.set(arr[i], i)

    }
    return []
}
let arr = [2, 5, 8, 99, 7]
let target = 7
let [a, b] = TwoSum(arr, target)
console.log("alksdsd", a, b)


// Time  complexity - o(n) 
// run the input one time 
// creating new space for n input 
// space complexity - o(n) 
// Why using Map instead of {}. Object literal Map is faster than {}.
// Map Store Number,String,object as key . {} -> is String, symbol , convert number to string
// let a= {}
// a[1]="ui"
// a["1"] = "0i"
// console.log(a) // {"1":"0i"} replace the values