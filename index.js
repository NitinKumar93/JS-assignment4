//ques1. Find the Product. 
let arr = [1, 2, 3, 4, 5];
let product = 1;

for (let i = 0; i < arr.length; i++) {
  product *= arr[i];
}

console.log(product);

//ques2. Find the Sum. 
let arr2 = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}

console.log(sum);

//ques3. Count Occurrences 
let arr3 = [3, 3, 1, 2];
let k = 3;
let count = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === k) {
    count++;
  }
}

console.log(count);

//ques4.Even Odd 
let arr4 = [1, 2, 3, 4, 5, 6, 7];
let even = 0;
let odd = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    even += arr[i];
  } else {
    odd += arr[i];
  }
}

console.log(even, odd);

//ques5.Find whether the number is present or not
let arr5 = [1, 2, 3, 4, 5];
let num = 2;
let found = "NO";

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === num) {
    found = "YES";
    break;
  }
}

console.log(found);

//ques6.Higher Age 
let arr6 = [11, 23, 3, 45, 72, 68];
let result = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= 18) {
    result.push(arr[i]);
  }
}

console.log(result);

//ques7.Increment the Array Elements 
let arr7 = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
  arr[i] = arr[i] + 1;
}

console.log(...arr);

//ques8.Pass or Fail.
 let arr8 = [13, 89, 45, 98, 67, 45, 54];
let result1 = "YES";

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 32) {
    result = "NO";
    break;
  }
}

console.log(result);

//ques9.Unique Color Shirt 
let arr9 = [3, 2, 4, 1, 2, 3];
let countMap = {};
let uniqueCount = 0;

for (let i = 0; i < arr.length; i++) {
  let color = arr[i];
  if (countMap[color]) {
    countMap[color]++;
  } else {
    countMap[color] = 1;
  }
}

for (let key in countMap) {
  if (countMap[key] === 1) {
    uniqueCount++;
  }
}

console.log(uniqueCount); 

//ques10.Min and Max 
let arr10 = [66, 33, 11, 44, 66, 22, 77];
let min = arr[0];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] < min) min = arr[i];
  if (arr[i] > max) max = arr[i];
}

console.log(min, max);