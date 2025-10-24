var CarName;
(function (CarName) {
    CarName[CarName["Honda"] = 10] = "Honda";
    CarName[CarName["Toyota"] = 11] = "Toyota";
    CarName[CarName["Alto"] = 12] = "Alto";
    CarName[CarName["Swift"] = 13] = "Swift";
})(CarName || (CarName = {}));
console.log(CarName);
console.log("Value of Alto is : " + CarName.Alto);
