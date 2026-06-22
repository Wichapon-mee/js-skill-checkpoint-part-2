const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

// เริ่มเขียนโค้ดตรงนี้
let  allPeople = [];
let  totalSchoolPeople = [...techupPeople,...techcoolPeople]
    for (let i = 0; i < totalSchoolPeople.length ; i++ ){
            if (totalSchoolPeople[i].age < 20){
              allPeople.push(totalSchoolPeople[i]);
            }
           
    }
console.log(allPeople)
