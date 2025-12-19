/* console.log(i);


//1~10 오름차순으로 세로로 숫자






//1 2 4 5 7 


for(let i=





)








console.log('------------------------------------------반복문에 레이블 지정, 별명 지정');*/

outer:
for(let i=0; i<10; i++) {
    for (let i=0; k=0; k<10; k++){
        if(k == 5) { continue outer;}
        console.log('i:${i}, k:${k}');
    }
          continue outer;
          //break;안쪽 







outer:
for(let i=0; i<10; i++) {
    for (let i=0; k=0; k<10; k++){
        if(k == 5) { continue outer;}
        console.log('i:${i}, k:${k}');
    }
}
    console.log('');
}