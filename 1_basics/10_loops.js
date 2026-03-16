/**
 * Loops
 * 
 * 1) for
 * 2) while
 * 
 */
for(let i = 0; i < 10; i++){
    console.log(i);
}

console.log('------------------');

for(let i = 10; i > 0; i--){
    console.log(i);
}

console.log('------------------');

for(let i = 0; i < 3; i++){
    for(let j = 3; j > 0; j--){
        console.log(i, j);
    }
}

/**
 * *를 이용해서 6x6의 정사각형을 출력해라
 */
let square = '';
let side = 6;

for(let i = 0; i < side; i++){
    for(let j = 0; j < side; j++){  
        square += '*';    
    }
    square += '\n';
}
    console.log(square);


// 피라미드 삼각형 코드
let triangle = '';
let side = 6;

for (let i = 0; i < side; i++) {
    // 1. 공백 넣기 (점점 줄어듦)
    for (let j = 0; j < side - i - 1; j++) {
        triangle += ' ';
    }
    // 2. 별 넣기 (1, 3, 5, 7... 홀수로 늘어남)
    for (let k = 0; k < (i * 2 + 1); k++) {
        triangle += '*';
    }
    triangle += '\n'; // 줄바꿈
}

console.log(triangle);

//  출력 결과
//      *
//     ***
//    *****
//   *******



/**
 * for ... in  // for in은 인덱스 값 출력
 */
const yujin = {
    name: '안유진',
    year: 2003,
    group: '아이브'    
}

console.log('------------------');

for(const key in yujin){
    console.log(key);
}

console.log('------------------');

const iveMembersArray = ['안유진', '가을', '레이', '장원영', '리즈', '이서'];

for(let key in iveMembersArray){
    console.log(key);
    console.log(`${key}:${iveMembersArray[key]}`);
}

/**
 * for ... of // for of는 변수값 출력
 */
for(let value of iveMembersArray){
    console.log(value);
}

/**
 * While    // while문은 먼저 조건이 참인지 확인한 후에 바디에 있는 number++를 실행한다.
 */
let number = 0;

while(number < 10){
    number++;
}
console.log(number);

/**
 * do... while  // do while문은 먼저 바디(number++)를 실행한 후에 조건이 참인지 판단한다.
 */

number = 0;

do{
    number++;
}while(number < 10);

console.log(number);

/**
 * break
 */
console.log('------------------');

for(let i = 0; i < 10; i++){
    if(i === 5){
        break;
    }
    console.log(i);
}

console.log('------------------');

number = 0;

while(number < 10){     // 1번 실행
    if(number === 5){   // 3번 실행
        break;          // 4번 실행
    }

    number++;       // 2번 실행
    console.log(number);    // 5번 실행
}

/**
 * continue // continue는 스킵
 */
console.log('------------------');

for(let i = 0; i < 10; i++){
    if(i === 5){
        continue;
    }
    console.log(i);
}

console.log('------------------');

number = 0;

while(number < 10){
    number++;

    if(number === 5){
        continue;
    }
    console.log(number);
}
    