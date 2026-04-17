let fruits = ["Apple", "Banana", "Mango"]
console.log(fruits)

console.log(fruits[0])
console.log(fruits[2])

fruits[1] = "BlackBerry"
console.log(fruits)

let arr = [1, 2, 3]
console.log(arr)
arr.push(4)
console.log(arr)

arr.pop()
console.log(arr)

arr.shift()
console.log(arr)

arr.unshift(0)
console.log(arr)

console.log(arr.length)

console.log(arr.indexOf(2))

console.log(arr.includes(3))
console.log(arr.includes(5))

let slicedArr = arr.slice(1,3)
console.log(slicedArr)

arr.splice(1, 1, 5)
console.log(arr)

let arr1 = ["a", "b", "c", "d"]

for(let i = 0; i < arr1.length; i++){
    console.log(arr1[i])
}

arr1.forEach(function(element){
    console.log(element)
});

//creating new array
let numbers = [1, 2, 3, 4]
let squaredNumbers = numbers.map(function(num){
    return num * num
})
console.log(squaredNumbers)

let num = [1,2,3,4,5,6,7,8,9,10]
let even = num.filter(n => n % 2 === 0)
console.log(even)

//reduce = tool used to condense the entire
// array into a single value

let num1 = [1,2,3,4]
let sum = num.reduce((total, n) => total + n, 0)
console.log(sum)

let arr2 = ["Hello", "World"]
let joinedString = arr2.join("->")
console.log(joinedString)

let arr3 = [1, 2, 3]
let arr4 = [4, 5, 6]
let mergedArr = arr3.concat(arr4)
console.log(mergedArr)

let arr5 = [3,7,1,5,2]
arr5.sort((a,b) => a-b)
console.log(arr5)
arr5.sort((a , b) => b - a)
console.log(arr5)

let matrix = [
    [1,2,3],
    [4,5,6],
];
console.log(matrix[0][1])
console.log(matrix[1][2])