let totalProduct = function (arrays) {
    let products = 1;
    for (let i = 0; i < arrays.length; i++) {
        let subarray = arrays[i];
        for (let j = 0; j < subarray.length; j++) {
            products *= subarray[j];
        }
    }
    return products;
};

let array1 = [
    [3, 5, 2], 
    [6,2],
];

let array2 = [
    [4, 6],
    [2, 3],
    [1, 2],
];
console.log(totalProduct(array1));
console.log(totalProduct(array2));