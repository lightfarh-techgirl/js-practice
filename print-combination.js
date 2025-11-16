let printCombination = function (array1, array2) {
    let arrays = [];
    for (let i = 0; i < array1.length; i++) {
        for (let j = 0; j < array2.length; j++) {
            console.log(array1[i], array2[j]);
        }
    }
};
let colors = ["gray", "cream", "cyan"];
let clothes = ["shirt", "flannel"];

printCombination(colors, clothes);
printCombination(["hot", "cold"], ["soup", "tea"]);