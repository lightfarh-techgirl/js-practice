let pairPrint = function (array) {
    let pairs = [];
    for (i = 0; i < array.length; i++) {
        let pair = array[i];
        for (j = i + 1; j < array.length; j++) {
            console.log(array[i] + " - " + array[j]);
        }
    }
};

pairPrint(["artichoke", "brocoli", "carrot", "daikon"]);
pairPrint(["apple", "banana", "clementine"]);