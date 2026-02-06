// Примеры
// chunk(['a', 'b', 'c', 'd'], 2)
// // [['a', 'b'], ['c', 'd']]
// chunk(['a', 'b', 'c', 'd'], 3)
// // [['a', 'b', 'c'], ['d']]

export default function chunk(array, size) {
  if (!Array.isArray(array) || size <= 0) return []; // .isArray проверяет массив

  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

console.log(JSON.stringify(chunk(['a', 'b', 'c', 'd'], 2))); // JSON.stringify - преобразует значение в строку JSON
console.log(JSON.stringify(chunk(['a', 'b', 'c', 'd', "s"], 4)));
console.log(JSON.stringify(chunk(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 3)));
