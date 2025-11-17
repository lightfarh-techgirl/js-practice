let makeMatrix = function (m, n, value) {
    let matrix = [];
    for (let i = 0; i < m; i++) {
        let heigth = [];
        for (let j = 0; j < n; j++) {
            heigth.push(value);
        }
        matrix.push(heigth);
    } return matrix;
};

console.log(makeMatrix(3, 5, null));
console.log(makeMatrix(4, 2, "x"));
console.log(makeMatrix(2, 2, 0));