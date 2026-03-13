/**
 * function -> 함수(params) { 
 * 파라미터 : 함수를 정의할 때 함수 내부로 전달될 값을 받기 위해 선언하는 변수
 */

/**
 * 만약에 2라는 숫자에 * 10 / 2 % 3 스트링으로 변환해서
 * 반환하고 싶다면 어떻게 해야할까?
 */
console.log((2 * 10 / 2 % 3).toString());
console.log((3 * 10 / 2 % 3).toString());

/**
 * DRY
 * D -> Don't
 * R -> Repeat
 * Y -> Yourself
 */
function calculate() {
    console.log((2 * 10 / 2 % 3).toString());
}

// calculate();

function calculate(number) {
    console.log((number * 10 / 2 % 3).toString());
}

/**
 * 함수에서 입력받는 값에 대한 정의를 parameter라고 한다. 위의 함수에서는 number가 parameter이다.
 * 
 * 실제 입력하는 값은 argument라고 한다. 위의 함수에서는 calculate(4)에서 4가 argument이다.
 */

calculate(4);
calculate(5);

console.log('------------------');

function multiply(x, y) {
    console.log(x * y);
}

multiply(2, 4);

function multiply(x, y = 10) {
    console.log(x * y);
}

multiply(2, 4);
multiply(2);

/**
 * 반환받기
 * return 받기
 * // return 함수 // return 함수 쓰는 이유 밖에서 변수에 저장하거나 다른 곳에 써먹고 싶을 때
 */
console.log('------------------');
function multiply(x, y){
    return x * y;
}

const result1 = multiply(2, 4);  
console.log(result1);

const result2 = multiply(4, 5);
console.log(result2);

/**
 * Arrow 함수
 */

const mulitply2 = (x, y)=> {
    return x * y;
}
console.log(mulitply2(3,4));

const multiply3 = (x, y) => x * y;
console.log(multiply3(4,5));

const multiply4 = x => x * 2;
console.log(multiply4(2));

const multiply5 = x => y => z => `x:${x} y: ${y} z:${z}`;
console.log(multiply5(2)(5)(7));

function multiply6(x){
    return function(y){
        return function(z){
            return `x:${x} y: ${y} z:${z}`
        }
    }
}
console.log(multiply6(3)(4)(5));

const mulitplyTwo = function(x, y) {    // const mulitplyTwo = (x, y) => { 
    return x * y;
}
console.log(mulitplyTwo(4, 5));

const mulitplyThree = function(x, y, z){    // 인덱스 x : 0번, y : 1번, z : 2번
    console.log(arguments);
    return x * y * z;

}

console.log('--------------------');
console.log(mulitplyThree(4,5,6));

const mulitplyAll = function(...arguments){
    return Object.values(arguments).reduce((a,b) => a * b, 1);

}
console.log(mulitplyAll(3, 4, 5, 6, 7, 8, 9, 10));

(function(x, y){
    console.log(x * y);
})(4, 5) 

console.log(typeof multiply); 
console.log(mulitply instanceof Object); // 좌측에 있는 값이 우측에 있는 값과 타입이 같냐는 느낌
                                         // 함수는 Object

