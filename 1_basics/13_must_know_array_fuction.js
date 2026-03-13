/**
 * Array Functions
 */
let iveMembers = [
    '안유진',
    '가을',
    '레이',
    '장원영',
    '리즈',
    '이서',
];

console.log(iveMembers);

// push() : 원본을 수정함
console.log(iveMembers.push('코드팩토리')); // 마지막 값 반환
console.log(iveMembers);    // 마지막 값 추가

console.log('-------------------');

// pop()
console.log(iveMembers.pop()); // 마지막 값 반환
console.log(iveMembers);    // 마지막 값 삭제

// shift()
console.log(iveMembers.shift()); // 첫번째 값 반환
console.log(iveMembers);    // 첫번째 값 삭제

// unshift()
console.log(iveMembers.unshift('안유진')); // 첫번째 값 반환
console.log(iveMembers);    // 첫번째 값 삭제

console.log('-------------------');

// splice()
console.log(iveMembers.splice(0, 3)) // 인덱스 0번, 3개 삭제
console.log(iveMembers);    // 삭제된 값, 삭제된 후의 값 반환

iveMembers = [
    '안유진',
    '가을',
    '레이',
    '장원영',
    '리즈',
    '이서',
];

console.log(iveMembers);

// concat() : 원본은 그대로 두고 새로운 배열을 만듦
console.log(iveMembers.concat('코드팩토리'));
console.log(iveMembers);

// slice() : 원본은 그대로 두고 새로운 배열을 만들고 자름
console.log(iveMembers.slice(0, 3)); // 0번 인덱스부터 2번 인덱스까지 잘라서 반환

// spread operator
let iveMembers2 = [
    ...iveMembers,
]
console.log(iveMembers2);

let iveMembers3 = [
    iveMembers,
]
console.log(iveMembers3);

console.log('--------------');

let iveMembers4 = iveMembers;
console.log(iveMembers4); 
console.log(iveMembers4 === iveMembers);

console.log([
    ...iveMembers, // 새로운 array 탄생
] === iveMembers);

// join()
console.log(iveMembers.join());
console.log(iveMembers.join('/'));
console.log(iveMembers.join(', '));

console.log('--------------');

// sort()
// 오름차순
iveMembers.sort();
console.log(iveMembers);

console.log(iveMembers.reverse());

let numbers = [
    1,
    9,
    7,
    5,
    3,
];
console.log(numbers);

// a, b를 비교했을때
// 1) a를 b보다 나중에 정렬하려면 (뒤에두려면) 0보다 큰 숫자를 반환
// 2) a를 b보다 먼저 정렬하려면 (앞에두려면) 0보다 작은 숫자를 반환
// 3) 원래 순서를 그대로 두려면 0을 반환


// ex) let numbers = [10, 5];

// numbers.sort((a, b) => {
//   if (a > b) return 1;   // a(10)가 b(5)보다 크니까 양수 반환 -> 순서 바꿈 [5, 10]
//   if (a < b) return -1;  // a가 작으면 음수 반환 -> 순서 유지
//   return 0;              // 같으면 0
// });

numbers.sort((a, b)=>{
    return a > b ? 1 : -1;
});
console.log(numbers);

numbers.sort((a, b) => a > b ? -1 : 1);
console.log(numbers);

// map() : 원래 원본을 바꾸지 않고 새로운 배열을 반환해준다
console.log('---------------------')
console.log(iveMembers.map((x) => x));
console.log(iveMembers.map((x) => `아이브: ${x}`));

console.log(iveMembers.map((x) => {
    if(x === '안유진'){
        return `아이브: ${x}`;
    }else{
        return x;
    }
}));
console.log(iveMembers);

// filter() : true, false
numbers = [1, 8, 7, 6, 3];

console.log(numbers.filter((x) => x % 2 === 0));

// find() : 해당하는 숫자의 제일 첫번째 값
console.log(numbers.find((x)=> x % 2 === 0));

// findIndex() : 해당하는 숫자의 제일 첫번째 index번호
console.log(numbers.findIndex((x) => x % 2 === 0));

// reduce()
console.log(numbers.reduce((p, n) => p + n, 0));
 


