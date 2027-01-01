console.log("==========.  MIT-Q-TASK.  ==========");

// Shunday function yozing,
// u 2 ta parametrgga ega bolib birinchisi object, ikkinchisi string.
// Agar string parametr objectni propertysi bolsa true bolmasa false qaytarsin.
// MASALAN: hasProperty({name: "BMW", model: "M3"}, "model") return true;
// hasProperty({name: "BMW", model: "M3"}, "year") return false.

function hasProperty(card, lable) {
  return lable in card; // in tekshiryabdi cardda labellar borligini bolsa ture beradi yoq bolsa false  (consoledagi guli qavs card{}), (guli qavs ichidagi name:, model:, year: labellar )
}

console.log(hasProperty({ name: "mers", model: "cls", year: "2006" }, "year")); // va biz cardda "year" nomli lable borlini tekshiryabmiz true qaytaradi shunki bor
