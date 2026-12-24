console.log("==========.  MIT-N-TASK.  ==========");

//Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham,
// orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.
// MASALAN: palindromCheck("dad") return true; palindromCheck("son") return false.

// ozm tuzdm albatta aidan uch hil tushuncha olgan holda ("va AIdan code soralmadi faqat tushuncha")

//   bu funcsiya sozning boshki harfni oxirgi harf bilan keyingi harfni oxiridan keyingisi bilan va shunday ortagacha taqoslaydi togri holda tru yoki false qaytaradi
function palindromCheck(word) {
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      return false;
    }
  }
  return true;
}
// bu funcsiya sozni teskari ogiradi va eski soz bilan taqqoslaydi togri holda true, yoki false qaytaradi
console.log(palindromCheck("abba"));

function PalindromCheck(word) {
  let reversed = word.split("").reverse().join("");

  return word === reversed;
}

console.log(PalindromCheck("hello"));

// bu funcsiya sozning chap tomonini ong tarafiga taqqoslaydi birhil bolgan holda true, yokida false qaytaradi
function PalindromCheck(word) {
  let left = 0;
  let right = word.length - 1;
  while (left < right) {
    if (word[left] !== word[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(PalindromCheck("level"));
