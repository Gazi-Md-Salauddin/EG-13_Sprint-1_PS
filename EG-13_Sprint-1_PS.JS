// number 1

function isLeapYear(year) {
    return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

console.log(isLeapYear(2024));



//  NUmber 2

function generateFibonacci(n) {
    const fibonacci = [];

    if (n <= 0) {
        return fibonacci;
    }

    fibonacci.push(0);

    if (n === 1) {
        return fibonacci;
    }
    fibonacci.push(1);

    for (let i = 2; i < n; i++) {
        fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }

    return fibonacci;
}

console.log(generateFibonacci(7))


// Number 3

function findGCD(a, b){
    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }

    return a;
}
 console.log(findGCD(48, 18));


//  Number 4

function findLCM(a, b) {
    let x = a;
    let y = b;

    while (y !== 0) {
        let remainder= x % y;
        x = y;
        y = remainder
    }

    return Math.abs(a * b) / x;
}

console.log(findLCM(12, 18));



//  Number 5

function isPrime(num){
    if (num < 2) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
 console.log(isPrime(29))

//  Number 6 

function mergeSortedArrays(arr1, arr2) {
  const result = [];

  let i = 0;
  let j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    result.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    result.push(arr2[j]);
    j++;
  }

  return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
// [1, 2, 3, 4, 5, 6]


//Number 7 

function findMedian(arr) {
  const sorted = [...arr].sort((a, b) => a - b);

  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }

  return sorted[middle];
}

console.log(findMedian([7, 2, 5, 1, 9]));
// 5


//Number 8 

function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num !== largest) {
      second = num;
    }
  }

  return second;
}

console.log(secondLargest([10, 5, 8, 20, 15]));
// 15


// Number 9

function findMode(arr) {
  const frequency = {};
  let maxFrequency = 0;
  let mode = arr[0];

  for (const item of arr) {
    frequency[item] = (frequency[item] || 0) + 1;

    if (frequency[item] > maxFrequency) {
      maxFrequency = frequency[item];
      mode = item;
    }
  }

  return mode;
}

console.log(findMode([1, 2, 2, 3, 3, 3, 4]));
// 3



// Number 10

function naturalSort(arr) {
  return arr.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  );
}

console.log(naturalSort([
  "file10",
  "file2",
  "file1",
  "file20",
  "file3"
]));

// ["file1", "file2", "file3", "file10", "file20"]