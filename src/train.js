console.log("==========.  MIT-O-TASK.  ==========");

//Shunday function yozing,
// u har xil valuelardan iborat array qabul qilsin va array ichidagi sonlar yigindisini hisoblab chiqqan javobni qaytarsin.
// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45.

function calculateSumOfNumbers(umumraqam) {
  let raqam = 0;

  for (const value of umumraqam) {
    if (typeof value === "number") {
      raqam = raqam + value;
    }
  }
  return raqam;
}

console.log(calculateSumOfNumbers([15, { num: 15 }, false, 22])); // should print 45

//   gurux ishi

function calculateSumOfNumbers(numbers) {
  const result = numbers.reduce((total, curValue) => {
    if (typeof curValue === "number") {
      return total + curValue;
    }

    return total;
  }, 0);

  return result;
}

console.log(calculateSumOfNumbers([30, "10", { son: 10 }, true, 25]));
