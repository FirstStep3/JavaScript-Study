/**
 * Operators
 * 
 * 연산자
 */

/**
 * 산술 연산자
 * 1) 덧셈
 * 2) 뺄셈
 * 3) 곱셈
 * 4) 나눗셈
 * 5) 나머지
 */
console.log(10 + 10);
console.log(10 - 10);
console.log(10 * 10);
console.log(10 / 10);
console.log(10 % 10);
console.log(10 % 3);

console.log('------------------');

console.log(10 * (10 + 10));     

/**
 * 증가와 감소
 */
let number = 1;

number ++;
console.log(number);

number --;
console.log(number);

console.log('------------------');  

/**
 * 연산자의 위치
 * 
 */

let result = 1;
console.log(result); // (1) 출력: 1

// 1. 후위 증가 (나중에 더함)
result = number ++; 
// 동작: result에 현재 number값(1)을 먼저 할당하고, 그 후에 number를 2로 올림
console.log(result, number); // (2) 출력: 1, 2

// 2. 후위 감소 (나중에 뺌)
result = number --; 
// 동작: result에 현재 number값(2)을 먼저 할당하고, 그 후에 number를 1로 내림
console.log(result, number); // (3) 출력: 2, 1

// 3. 전위 증가 (먼저 더함)
result = ++ number; 
// 동작: number를 먼저 2로 올리고, 그 값을 result에 할당 (result는 2)

// 4. 전위 감소 (먼저 뺌)
result = -- number; 
// 동작: number를 먼저 1로 내리고, 그 값을 result에 할당 (result는 1)
console.log(result, number); // (4) 출력: 1, 1


/**
 * 숫자 타입이 아닌 타입에 +, - 사용하면 어떻게 될까?
 * 
 */
let sample = '99';

console.log(+ sample);
console.log(typeof + sample);

console.log(sample);
console.log(typeof sample);

sample = true;
console.log(+sample);
console.log(typeof + sample);

sample = false;
console.log(+sample);
console.log(typeof + sample);

sample = '안유진';
// NaN => Not a Number
console.log(+sample);

sample = '99';
console.log(-sample);
console.log(typeof - sample);

/** 
 * 할당연산자 (assignment operator)
 * */
number = 100;
console.log(number);

number += 10;
console.log(number);

number -= 10;
console.log(number);

number *= 10;
console.log(number);

number /= 10;
console.log(number);    

number %= 10;
console.log(number);

/**
 * 비교 연산자 (comparison operator)
 * 
 * 1) 값의 비교 : ==, !=
 * 2) 값과 타입의 비교 : ===, !==
 */

console.log(5 == 5);
console.log(5 == '5'); 
console.log(0 == '');
console.log(true == 1);
console.log(false == 0);
console.log(true == '1');

console.log('------------------');

console.log(5 === 5);
console.log(5 === '5'); // 변환되는 값이 같더라도 타입이 다르면 false
console.log(0 === '');
console.log(true === 1);
console.log(false === 0);
console.log(true === '1');

console.log('------------------');

console.log(5 != 5);
console.log(5 != '5'); 
console.log(0 != '');
console.log(true != 1);
console.log(false != 0);
console.log(true != '1');

console.log('------------------');

console.log(5 !== 5);
console.log(5 !== '5'); 
console.log(0 !== '');
console.log(true !== 1);
console.log(false !== 0);
console.log(true !== '1');

console.log('------------------');

// === 3개, !== 사용


/**
 * 대소 관계 비교 연산자
 */
console.log(100 > 1);
console.log(100 < 1);
console.log(100 >= 1);
console.log(100 <= 1);

console.log('------------------');

/**
 * 삼항 조건 연산자(ternary operator)
 * 
 */
console.log(10 > 0 ? '10이 0보다 크다': '10이 0보다 작다;') // 조건식 ? 참일 때의 왼쪽 값 반환 : 거짓일 때의 오른쪽 값 반환

console.log('------------------');

/**
 * 논리 연산자 (logical operator)
 * 
 * 1) && (and)
 * 2) || (or)
 */
// && 조건은 모두 true여야 true를 반환한다.
console.log(true && true);
console.log(true && false);
console.log(false && true);
console.log(false && false);

console.log('------------------');

// ||는 하나만 true여도 true를 반환한다.
console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);

console.log(10 > 1 && 20 > 2);
console.log(10 < 1 && 20 > 2);
console.log(10 < 1 && 20 < 2);

console.log('------------------');

console.log(10 > 1 || 20 > 2);
console.log(10 < 1 || 20 > 2);
console.log(10 < 1 || 20 < 2);

console.log('------------------');

/**
 * 단축평가 (short-circuit evaluation)
 * 
 * &&를 사용했을 때 좌측이 true면 우측 값 반환
 * &&를 사용했을 때 좌측이 false면 좌측 값 반환
 * ||를 사용했을 때 좌측이 true면 좌측 값 반환
 * ||를 사용했을 때 좌측이 false면 우측 값 반환
 */
console.log(true || '아이브');
console.log(false || '아이브');
console.log(false && '아이브');
console.log(true && '아이브');

console.log(true && true && '아이브');
console.log(true && false && '아이브');

/**
 * 지수 연산자
 */
console.log(2 ** 2);
console.log(10 ** 3);

/**
 * null 연산자
 */
let name;
console.log(name);

name = name ?? '코드팩토리'; // ?? 연산자는 name이 null 또는 undefined일 때 우측값인 '코드팩토리'를 할당한다. 
console.log(name);

name = name ?? '아이브'; // name 변수에 코드팩토리가 이미 할당되어 있기 때문에 아이브가 아닌 코드팩토리가 출력된다.
console.log(name);

let name2;
name2 ??= '코드팩토리'; // name2 = name2 ?? 코드팩토리';
console.log(name2);

