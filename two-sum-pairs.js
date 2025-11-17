let twosumpairs = function (numbers, target) {
    let pairs = [];
    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {
            if (numbers[i]+ numbers[j] === target) {
                let pair = [ numbers[i], numbers[j] ];
                pairs.push(pair);
            }
        }
    } return pairs;
};

console.log(twosumpairs([2, 3, 4, 6, 5], 8));
console.log(twosumpairs([10, 7, 4, 5, 2], 12));
console.log(twosumpairs([3, 9, 8], 11));
console.log(twosumpairs([3, 9, 8], 10));