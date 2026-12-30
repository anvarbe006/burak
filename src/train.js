console.log("==========.  MIT-O-TASK.  ==========");

//Shunday function yozing,
//  u object qabul qilsin va arrayni object arrayga otkazib arrayni qaytarsin.
//  MASALAN: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]].

//.        gurux project

function objectToArray(object) {
  const result = [];

  for (const kalit of Object.keys(object)) {
    const qiymat = object[kalit];
    result.push([kalit, qiymat]);
  }

  return result;
}

const result = objectToArray({ bek: 300, anva: 222 });

console.log(result);
