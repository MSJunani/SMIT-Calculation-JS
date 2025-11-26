

// Using BODMAS
// 18÷(3+3)×4−{12−[5×(2+1)]}+7^2

var BO1 = 6;                        // (3+3)
var BO2 = 3;                        // (2+1)
var BO3 = 5*BO2;                    // [5x(2+1)]
var BO4 = 12-BO3;                   // {12-[5x(2+1)]
var BO5 = -(BO4);                   // -{12-[5x(2+1)]
var Division = 18/BO1;              // 18/(3+3)
var Multiplication = Division*4;    // 18/6x4
var Exponent = 7**2;                // 7^2
var Result = Multiplication + BO5 + Exponent;

console.log(Result);



