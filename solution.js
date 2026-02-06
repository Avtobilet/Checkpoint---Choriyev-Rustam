// getLongestLength('abcdeef') // 5
// getLongestLength('jabjcdel') // 7
// getLongestLength('') // 0

export default function getLongestLength(str) {
  let longest = 0;
  let current = '';
    for (const char of str) {
      if (current.includes(char)) {  // .includes чекает есть ли массив char. char символ
        const index = current.indexOf(char); // .indexOf - возвращает индекс первого "char" в строку "current"
        current = current.slice(index + 1);
      }
      current += char;
      longest = Math.max(longest, current.length); // .max - возвращает наибольшее чиселo;
    }
  return longest;
}

console.log(getLongestLength('abcdeef'));
console.log(getLongestLength('jabjcdel'));
console.log(getLongestLength('1234567890'));
