let zipper = function (str, num) {
    let zip = [];
    for (let i = 0; i < str.length; i++) {
        let el1 = str[i];
        let el2 = num[i];
        let pairs = [el1, el2];
        zip.push(pairs);
        } return zip;
    };

let array1 = ["a", "b", "c", "d"];
let array2 = [-1, -2, -3, -4];
console.log(zipper(array1, array2));

let array3 = ["whisper", "talk", "shout"];
let array4 = ["quiet", "normal", "loud"];
console.log(zipper(array3, array4));