//input: nums = [2, 7, 11, 15]
//target: 9 
//output: [0, 1]  (because nums[0] + nums[1] = 2 + 7 = 9)

function TwoSum(arr, target){
    for(let i=0; i<arr.length; i++){
        for(let j=0; j < arr.length ;j++){
            if(arr[i]+ arr[j] == target){
                return [i,j]
            }
        }
    }
    return [] 
}

let inputArray = [2,11,15,7]
let target = 20
let [a,b] = TwoSum(inputArray,target)
console.log("resulted result :",a,b)