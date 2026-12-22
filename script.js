function calculation_grade(score){
    if(score >= 80){
        grade = 'A'
    } else if(score >= 70){
        grade = 'B'
    } else if(score >= 60){
    grade = 'C'
    }else if(score >= 50){
    grade = 'D'
    }else{
    grade = 'F'
}
    return grade
}
//เรียกใช้ฟังก์ชั่น
let grade1 = calculation_grade(60)
console.log(grade1)

let score = [10,20,30]
for (let index = 0; index < score.length; index++){
    console.log('score',score[index])
}



score = score.map((s) => {
    return s * 2
})

score.forEach((s) => {
    console.log('score',s)
})