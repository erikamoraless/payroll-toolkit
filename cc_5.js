"use strict";


//Step 2
const employees = [
  { name: "Dean Winchester", hourlyRate: 25, hoursWorked: 38 },
  { name: "Castiel Winchester", hourlyRate: 20, hoursWorked: 45 },
  { name: "Sam Winchester", hourlyRate: 30, hoursWorked: 35 },
  { name: "Rowena MacLeod", hourlyRate: 18, hoursWorked: 30 }
];

const money = (num) => `$${num.toFixed(2)}`;


//Step 3
function calculateBasePay(rate,hours){
    const baseHours = Math.min(hours, 40);
    return baseHours * rate;
}

//step 4
function calculateOvertimePay(rate, hours){
    const overtimeHours = Math.max(0, hours -40);
    return overtimeHours * rate * 1.5;
}

// step 5
function calculateTaxes(grossPay){
    return grossPay * 0.15;
}