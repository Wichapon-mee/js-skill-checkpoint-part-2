const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
function  totalScoreStudent (info){
        return info.filter((number)=> number.score > 50)
                   .map((number)=> number.score * 0.1 + number.score )
                   .reduce((acc,cur) => acc + cur )
        

}

const totalscore = totalScoreStudent(students)
console.log(`Total score is ${totalscore}`)