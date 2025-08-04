console.log("=== Homework: Grade Calculator ===");

let score = [90, 90, 90, 90, 90]; 

let total = 0;
for (let i = 0; i < 5; i++) {
    total += score[i];
}
const avg = total / 5;
if (avg >= 90) {
    console.log("A");
} else if (avg >= 80) {
    console.log("B");
} else if (avg >= 70) {
    console.log("C");
} else {
    console.log("F");
}

