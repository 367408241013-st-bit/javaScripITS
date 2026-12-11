//let และกำหนดค่าเป็น array ที่มีสมาชิกตามลำดับดังนี้:"มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"
let fruits = ["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"];

//ใช้ method includes() ตรวจสอบ ว่าใน fruits มี "ทุเรียน" หรือไม่
methodIncludes = fruits.includes("ทุเรียน");
console.log(methodIncludes);

//ใช้ method includes() ตรวจสอบ ว่าใน fruits มี "ส้ม" หรือไม่
methodIncludes = fruits.includes("ส้ม");
console.log(methodIncludes);

// ใช้ method join() ต่อ สมาชิกทั้งหมดใน fruits เป็น String โดยใช้ตัวคั่น " / "
methodJoin = fruits.join(" / ");
console.log(methodJoin);

//ใช้ method reverse() สลับ ลำดับสมาชิกใน fruits จากหลังมาหน้า
methodReverse = fruits.reduce((acc, curr) => [curr, ...acc], []);
console.log(methodReverse);

//ใช้ method slice() ตัด สมาชิกตั้งแต่ index 0 ถึงก่อน index 2 ออกมา
methodSlice = fruits.slice(0, 2);
console.log(methodSlice);

//ใช้ method slice() ตัด สมาชิกตั้งแต่ index 1 ถึงก่อน index 4 ออกมา
methodSlice = fruits.slice(1, 4);
console.log(methodSlice);

//ประกาศตัวแปร prices ด้วย let และกำหนดค่าเป็น array [250, 45, 1200, 80, 300]
prices = [250, 45, 1200, 80, 300];

//ใช้ method sort() กับ prices โดยไม่ใส่ argument ใด ๆ แล้วเก็บผลไว้ในตัวแปร sortDefault
sortDefault = prices.sort();
console.log(sortDefault);

//ใช้ method sort() กับ prices โดยส่ง compare function (arrow function ที่รับพารามิเตอร์ a และ b) เพื่อเรียง จากน้อยไปมาก แล้วเก็บผลไว้ในตัวแปร sortPricesAsc
sortPricesAsc = prices.sort((a, b) => a - b);
console.log(sortPricesAsc);

//ใช้ method sort() กับ prices โดยส่ง compare function เพื่อเรียง จากมากไปน้อย แล้วเก็บผลไว้ในตัวแปร sortPricesDesc
sortPricesDesc = prices.sort((a, b) => b - a);
console.log(sortPricesDesc);