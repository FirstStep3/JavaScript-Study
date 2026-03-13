/**
 * Object / 객체 : 성격이 비슷한 애들끼리 묶는 역할
 */

// key : value pair
let yuJin = {
    name: '안유진',
    group: '아이브',
    dance: function(){
        return '안유진이 춤을 춥니다.';
    }

};
console.log(yuJin);
console.log(yuJin.name);
console.log(yuJin['name']);

const key = 'name';

console.log(yuJin[key]); 