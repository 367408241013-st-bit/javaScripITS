//ใน app.js ประกาศตัวแปร car ด้วย const และกำหนดค่าเป็น Object ที่มี property ดังนี้
//brand มีค่าเป็น "Toyota" (String)
// year มีค่าเป็น 2024 (Number)
// colors มีค่าเป็น array ["White", "Black", "Silver"] (Array)
// isElectric มีค่าเป็น false (Boolean)
const car = {
    Brand: "Toyota",
    year: 2024,
    colors: ["white", "black", "silver"],
    isElectric: false,
}
console.log(car);

//ใช้ operator typeof ตรวจสอบ ชนิดข้อมูลของ car
operatorTypeof = typeof car;
//แสดงผลด้วย console.log()
console.log(operatorTypeof);

//ใช้ Dot Notation เข้าถึง property colors แล้วดึง สมาชิกตัวแรก ของ array ออกมา
DotNotation = car.colors[0];
//แสดงผลด้วย console.log()
console.log(DotNotation);

//ใช้ Bracket Notation เข้าถึง property isElectric
BracketNotation = car["isElectric"];
//แสดงผลด้วย console.log()
console.log(BracketNotation);

//แสดงผลค่า brand ปัจจุบันด้วย console.log()
console.log(car.Brand);
//เปลี่ยน ค่า brand เป็น "Honda" และแสดงผลภายในคำสั่ง console.log() เดียวกัน
//ให้เขียนการกำหนดค่าไว้ในวงเล็บ ( ) ภายใน console.log()
console.log(car.Brand = "Honda");

//เพิ่ม property ใหม่ชื่อ model ให้กับ car โดยมีค่าเป็น "Civic"
propertyModel = car.model = "Civic";
//แสดงผล car ด้วย console.log()
console.log(car); //สังเกตว่า brand และ model เปลี่ยนไปจาก Step 1 อย่างไร