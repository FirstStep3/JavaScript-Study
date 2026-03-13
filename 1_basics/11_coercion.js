/**
 * 타입 변환
 * Type coercion
 * 
 * 1) 명시적    // toString
 * 2) 암묵적
 */
let age = 32;

// 명시적
let stringAge = age.toString();
console.log(typeof stringAge, stringAge); 

let test = age + '';
console.log(typeof test, test);

console.log('98' + 2);  // + 연산자는 문자열과 숫자 둘다 가능하기 때문에 문자열로 변환되어서 982가 출력된다.
console.log('98' * 2);  // * 연산자는 숫자만 가능하기 때문에 문자열이 숫자로 변환되어서 196이 출력된다.
console.log('98' - 2);  // - 연산자도 숫자만 가능하기 때문에 문자열이 숫자로 변환되어서 96이 출력된다.

console.log('------------------');
  
/**
 * 명시적 변환 몇가지 더 배우기
 */
console.log(typeof (99).toString(), (99).toString());
console.log(typeof (true).toString(), (true).toString());
console.log(typeof (Infinity).toString(), (Infinity).toString()); 

// 숫자 타입으로 반환
console.log(typeof parseInt('0'), parseInt('0'));
console.log(typeof parseFloat('0.99'), parseFloat('0.99'));
console.log(typeof + '1', '1');

console.log('---------------');
/**
 * Boolean 타입으로의 변환  // string 문자열 ''안의 값이 존재하면 true, 존재하지 않으면 false
 */
console.log(!!'addddddddddddddddddddx'); // 문자열이 빈 문자열이 아니기 때문에 true로 변환된다.

console.log(!!''); // 빈 문자열은 false로 변환된다.

console.log(!!0);   // 숫자 0은 false로 변환된다.
console.log(!!'0'); // 문자열 '0'은 빈 문자열이 아니기 때문에 true로 변환된다.
console.log(!!'false');
console.log(!!false) ;
console.log(!!undefined);
console.log(!!null);

console.log(!!{});  // object는 빈 객체라도 true로 변환된다.
console.log(!![]);  // 배열도 빈 배열이라도 true로 변환된다.

/**
 * 1) 아무 글자도 없는 String
 * 2) 값이 없는 경우
 * 3) 0
 * 
 * 모두 false를 반환한다.
 */