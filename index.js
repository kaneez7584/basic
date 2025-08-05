let a = [1, 2, 3];
let b = a;
console.log(a);
console.log(b);
b.pop();
console.log(b);
console.log(a);
let c = 23;
let d = c;
c = c + 5;

function getGrade(score) {
    if (score >= 90 && score <= 100) {
        console.log("A+ Grade");
    }
    else if (score >= 80 && score < 90) {
        console.log("A Grade");

    }
    else if (score >= 70 && score < 80) {
        console.log("B Grade");

    }
    else if (score >= 60 && score < 70) {
        console.log("C Grade");

    }
    else if (score >= 33 && score < 60) {
        console.log("D Grade");
    }
    else if (score >= 0 && score < 32) {
        console.log("F Grade");

    }
    else {
        console.log("Invalid Score");

    }
}
getGrade(145);  // Invalid Score
getGrade(56);


