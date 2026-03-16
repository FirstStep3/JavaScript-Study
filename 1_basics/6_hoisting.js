/**
 * Hoisting
 */

console.log('Hello');
console.log('World');
console.log('-------------------');

console.log(name);
var name = '코드팩토리';
console.log(name); 

/**
 * Hoisting은 무엇인가?
 * 
 * 모든 변수 선언문이 코드의 최상단으로 이동되는 것처럼 느껴지는 현상을 이야기한다.
 */
var name; // 변수 선언 후 값 할당 안했기 때문에
console.log(name); // undifiend 출력
name = '코드팩토리'; // 변수 선언, 값 할당 다 했음
console.log(name); // 그래서 코드팩토리 출력

console.log(yujin);
// let yujin = '안유진';
