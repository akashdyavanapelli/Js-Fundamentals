let findLargestNo = (arr) => {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
};

// console.log(findLargestNo([7, 2, 9, 4, 1]));

let findSmallestNo = (arr) => {
  let smallest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }

  return smallest;
};

// console.log(findSmallestNo([10, 5, 25, 8, 17]));

let findSum = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
};

// console.log(findSum([10, 20, 30, 40]));

let findCount = (arr) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 5) {
      count++;
    }
  }

  return count;
};

// console.log(findCount([1, 2, 4, 7, 8, 11]));

let findCountOccurrence = (arr) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 10) {
      count++;
    }
  }

  return count;
};

// console.log(findCountOccurrence([10, 4, 7, 10, 3, 7, 10]));

let findSecondDistinctLargest = (arr) => {
  let secdLarg = -Infinity;
  let largNo = -Infinity;

  for (const num of arr) {
    if (num > largNo) {
      secdLarg = largNo;
      largNo = num;
    } else if (num > secdLarg && num !== largNo) {
      secdLarg = num;
    }
  }

  return secdLarg === -Infinity ? undefined : secdLarg;
};

// console.log(findSecondLargest([10, 4, 7, 20, 15]));
// console.log(findSecondDistinctLargest([10, 20, 30]));
// console.log(findSecondDistinctLargest([5, 5, 4, 3]));
// console.log(findSecondDistinctLargest([7, 2, 9, 4, 1, 8, 9, 6]));

let findThirdLargest = (arr) => {
  // let largest = -Infinity;
  // let secondLargest = -Infinity;
  // let thirdLargest = -Infinity;

  // for (const num of arr) {
  //   if (num > largest) {
  //     thirdLargest = secondLargest;
  //     secondLargest = largest;
  //     largest = num;
  //   } else if (num > secondLargest && num !== largest) {
  //     thirdLargest = secondLargest;
  //     secondLargest = num;
  //   } else if (num > thirdLargest && num !== secondLargest && num !== largest) {
  //     thirdLargest = num;
  //   }
  // }

  arr.sort((a, b) => a - b);
  const thirdLargest = [...new Set(arr)];
  return thirdLargest[thirdLargest.length - 3];
  // return thirdLargest === -Infinity ? undefined : thirdLargest;
};

// console.log(findThirdLargest([10, 4, 7, 20, 15]));
// console.log(findThirdLargest([10, 20, 30]));
// console.log(findThirdLargest([5, 5, 4, 3]));
// console.log(findThirdLargest([10, 20, 15, 12]));
// console.log(findThirdLargest([10, 5, 20, 15]));

let countTypes = (arr) => {
  let positive = 0;
  let negative = 0;
  let zero = 0;

  for (const num of arr) {
    if (num > 0) {
      positive++;
    } else if (num < 0) {
      negative++;
    } else if (num === 0) {
      zero++;
    }
  }

  return { Positive: positive, Negative: negative, Zero: zero };
};

// console.log(countTypes([10, -5, 0, 7, -2, 0, 8]));

let findMaxMin = (arr) => {
  let largest = arr[0];
  let smallest = arr[0];

  for (const num of arr) {
    if (num > largest) {
      largest = num;
    }

    if (num < smallest) {
      smallest = num;
    }
  }

  console.log(largest, smallest);
  return { Largest: largest, Smallest: smallest };
};

// console.log(findMaxMin([7, 2, 9, 4, 1, 8]));

let findFirstDuplicate = (arr) => {
  const set = new Set();
  for (const num of arr) {
    if (set.has(num)) {
      return num;
    }

    set.add(num);
  }

  return "there is no duplicate values";
};

// console.log(findFirstDuplicate([4, 2, 7, 2, 9, 4]));

let findNonRepeating = (arr) => {
  let map = new Map();

  for (const num of arr) {
    map.set(num, (map.get(num) || 0) + 1);
  }

  for (let i = 0; i < arr.length; i++) {
    if (map.get(arr[i]) === 1) {
      return arr[i];
    }
  }

  return -1;
};

// console.log(findNonRepeating([4, 2, 7, 2, 4, 9]));

let findTwosSum = (arr, target) => {
  // for (let i = 0; i < arr.length; i++) {
  //   for (let j = i + 1; j < arr.length; j++) {
  //     if (arr[i] + arr[j] === target) {
  //       return [arr[i], arr[j]];
  //     }
  //   }
  // }
  // return -1;
  // let seen = new Set();
  // for (let i = 0; i < arr.length; i++) {
  //   compliment = target - arr[i]
  //   if (seen.has(compliment)) {
  //     return [compliment, arr[i]]
  //   }
  //   seen.add(arr[i])
  // }
  // return -1
  // let left = 0;
  // let right = arr.length - 1;
  // while (left < right) {
  //   let sum = arr[left] + arr[right];
  //   if (sum === target) {
  //     return [arr[left], arr[right]];
  //   } else if (sum < target) {
  //     left++;
  //   } else {
  //     right--;
  //   }
  // }
  // return []
};

// console.log(findTwosSum([2, 7, 11, 15], 9));
// console.log(findTwosSum([1, 2, 3, 4, 6, 8, 9], 10));

let maxSumSubarray = (arr, k) => {
  let window = 0;

  for (let i = 0; i < k; i++) {
    window += arr[i];
  }

  let maxSum = window;

  for (let i = k; i < arr.length; i++) {
    window = window - arr[i - k] + arr[i];

    if (window > maxSum) {
      maxSum = window;
    }
  }

  return maxSum;
};

// console.log(maxSumSubarray([2, 1, 5, 1, 3, 2], 3));
// console.log(maxSumSubarray([5, 4, 3, 2, 1], 2));
// console.log(maxSumSubarray([10, 20, 30, 40, 50], 3));

// let maxSum = -Infinity
// for (let i = 0; i < arr.length - k; i++) {
//   let sum = 0;

//   for (let j = i; j < k + i; j++) {
//     sum += arr[j];
//   }

//   if (sum > maxSum) {
//     maxSum = sum;
//   }
// }

// return maxSum;

let minSubArrayLen = (arr, target) => {
  let minLength = Infinity;
  let left = 0;
  let sum = 0;

  for (let right = 0; right < arr.length; right++) {
    sum += arr[right];

    while (sum >= target) {
      // console.log("right",sum);
      if (right - left + 1 < minLength) {
        minLength = right - left + 1;
        // console.log("minLength", minLength);
      }

      sum -= arr[left];
      // console.log("Left", sum);
      left++;
    }
    // console.log("281", minLength, sum);

    // console.log(right, sum);
  }

  return minLength === Infinity ? 0 : minLength;
};

// console.log(minSubArrayLen([2, 3, 1, 2, 4, 3], 7));

let longestUniqueSubstring = (str) => {
  let maxLength = -Infinity;
  let left = 0;
  const set = new Set();

  for (let right = 0; right < str.length; right++) {
    while (set.has(str[right])) {
      set.delete(str[left]);
      left++;
    }

    set.add(str[right]);

    if (right - left + 1 > maxLength) {
      maxLength = right - left + 1;
    }
  }

  return maxLength === -Infinity ? 0 : maxLength;
};

// console.log(longestUniqueSubstring("abcabcbb"));
// console.log(longestUniqueSubstring("bbbbb"));
// console.log(longestUniqueSubstring("pwwkew"));
// console.log(longestUniqueSubstring(""));

let findLongestSubStr2Distinct = (str, k) => {
  let maxLength = 0;
  let window = 0;
  // let StoreStr = ;
  for (let i = 0; i < str.length; i++) {
    if (map.has(str[i])) {
    }
  }
};

// console.log(findLongestSubStr2Distinct("eceba", 2));

const maxSumSubarray1 = (arr, k) => {
  // let sumWindow = 0;

  // for (let i = 0; i < k; i++) {
  //   sumWindow += arr[i]
  // }

  // let maxLength = sumWindow

  // // console.log(sumWindow);

  // for (let i = k; i < arr.length; i++) {
  //   sumWindow =  sumWindow - arr[i-k] + arr[i]

  //   if (sumWindow > maxLength) {
  //     maxLength = sumWindow
  //   }
  // }

  // return maxLength;
  let maxSum = -Infinity;

  for (let i = 0; i <= arr.length - k; i++) {
    let sum = 0;
    for (let j = i; j < k + i; j++) {
      sum += arr[j];
    }

    if (sum > maxSum) {
      maxSum = sum;
    }
  }

  return maxSum;
};

// console.log(maxSumSubarray1([1, 2, 3, 4, 5], 3));

let minSumSubarray = (arr, target) => {
  let left = 0;
  let sum = 0;
  let minLength = Infinity;

  for (let right = 0; right < arr.length; right++) {
    sum += arr[right];

    while (sum >= target) {
      if (right - left + 1 < minLength) {
        minLength = right - left + 1;
      }

      sum -= arr[left];
      left++;
    }
  }

  return minLength;
};

// console.log(minSumSubarray([2, 1, 5, 2, 3, 2], 7));

let maxVarSumSubarray = (arr, target) => {
  let left = 0;
  let sum = 0;
  let maxLength = -Infinity;

  for (let right = 0; right < arr.length; right++) {
    sum += arr[right];
    while (sum > target) {
      sum -= arr[left];
      left++;
    }

    if (right - left + 1 > maxLength) {
      maxLength = right - left + 1;
    }
  }

  return maxLength === -Infinity ? 0 : maxLength;
};

console.log(maxVarSumSubarray([2, 1, 5, 1, 3, 2], 7));
