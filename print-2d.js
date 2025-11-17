let print2d = function (array) {
    for (let i = 0; i < array.length; i++) {
        let subarray = array[i];
        for (let j = 0; j < subarray.length; j++) {
            console.log(subarray[j]);
        }
    }
};

let array1 = [
    ["a", "b", "c", "d"],
    ["e", "f"],
    ["g", "h", "i"],
];

let array2 = [
    [9, 3, 4],
    [11], 
    [42, 100]
];

print2d(array1);
print2d(array2);