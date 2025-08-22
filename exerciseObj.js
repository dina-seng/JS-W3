// EXERCISE 1: Basic object destructuring
const ExerciseObj1 = () => {

    // 1. Create an object 'student' with fullName, age, and gender
    //    Hint: use { key: value, ... } format
    let student = {fullName:"dina-seng", age: 19, gender:"Male"};
    // 2. Destructure the object into variables studentName, studentAge, studentGender
    //    Hint: use let { ... } = object
    let {fullName: studentName,age: studentAge,gender: studentGender} = student;
    // 3. Log the variables in console using template literals
    console.log(`  Name : ${studentName}\n  Age : ${studentAge}\n  Gender : ${studentGender}`);
}
// ExerciseObj1();


// EXERCISE 2: Destructuring with variable renaming
const ExerciseObj2 = () => {

    // 1. Create an object 'teacher' with fullName, age, and gender
    let teacher = {FullName: "Teacher-MengEang", age: 20, gender: "Male"};
    // 2. Destructure and rename variables to teacherName, teacherAge, teacherGender
    //    Hint: use colon syntax { originalKey: newVariable }
    let {FullName: teacherName, age: teacherAge, gender: teacherGender} = teacher;
    // 3. Log the renamed variables in console
    console.log(`Fullname : ${teacherName}  \nAge : ${teacherAge}   \nGender : ${teacherGender}`);

}

// ExerciseObj2();


// EXERCISE 3: Destructuring with nested array
const ExerciseObj3 = () => {

    // 1. Create an object 'employee' with fullName, age, gender, and addresses (array with 2 elements)
    //    Hint: addresses: ["address1", "address2"]
    let employee = {fullName: "dina-seng", age: 19, gender: "Male", addresses: ["officeAddress", "homeAddress"]};
    // 2. Destructure object and array into empName, empAge, empGender, officeAddress, homeAddress
    //    Hint: use let { key, addresses: [a1, a2] } = employee
    let {fullName: empName, age: empAge, gender: empGender, addresses: [address1, address2]} = employee;
    // 3. Log all variables including address elements
    console.log(` empName : ${empName}   \n empAge : ${empAge}    \n empGender : ${empGender} \n Address 1 : ${address1}  \n Address 2 : ${address2}`);
}

// ExerciseObj3();


// EXERCISE 4: Destructuring with nested object
const ExerciseObj4 = () => {

    // 1. Create an object 'teacher2' with fullName, age, gender, and location (nested object with street and district)
    let teacher2 = {fullName: "DINA", age: 19, gender: "Male", location: {street: "S-109", district: "DounPenh"}};
    // 2. Destructure object and nested object into tName, tAge, tGender, street, district
    //    Hint: use let { key, location: { street, district } } = teacher2
    let {fullName: tName, age: tAge, gender: tGender, location: {street, district}} = teacher2;
    // 3. Log all variables including nested object properties
    console.log(`Name : ${tName}    \nAge : ${tAge}     \nGender : ${tGender}     \nLocation : ${street},${district} `);

}

// ExerciseObj4();


// EXERCISE 5: Destructuring with default value and updating object
const ExerciseObj5 = () => {

    // 1. Create an object 'student2' with firstName, lastName, age (no gender)
    let student2 = {firstName: "dina", lastName: "seng", age: 19};
    // 2. Destructure with default value for missing property gender
    //    Hint: { firstName, lastName, age, gender = "Male" }
    let {firstName, lastName, age, gender = "Male"} = student2;
    // 3. Log destructured variables including default value
    console.log(`FirstName : ${firstName} \nLastName :  ${lastName}  \nAge : ${age} \nGender : ${gender}`);
    // 4. Add the defaulted property back to the object
    //    Hint: object.property = value
    student2.gender = gender;
    // 5. Log the total number of properties in the object
    //    Hint: use Object.keys(obj).length
    console.log( "Length of Object is : " + Object.keys(student2).length);

}

// ExerciseObj5();


// BONUS EXERCISE: Combined array and object destructuring

const BonusExercise = () => {

    // 1. Create an array 'staffList' with 3 objects, each representing a staff member
    //    Each object should have: fullName, age, gender, and department
    //    Example:
    //    { fullName: "Alice", age: 25, gender: "Female", department: "Math" }
    let staffList = [
        {fullName: "dina", age: 19, gender: "male", department: "IT"},
        {fullName: "Molika", age: 17, gender: "female", department: "Accountant"},
        {fullName: "SiekFong", age: 18, gender: "male", department: "Security"}
    ];
    // 2. Use array destructuring to extract the first two staff members into variables: firstStaff, secondStaff
    let [firstStaff, secondStaff] = staffList;
    // 3. Destructure each object to extract:
    //    - firstStaff: staff1Name, staff1Age, staff1Gender, staff1Dept
    //    - secondStaff: staff2Name, staff2Age, staff2Gender, staff2Dept
    let {fullName: staff1Name, age: staff1Age, gender: staff1Gender, department: staff1Dept} = firstStaff;
    let {fullName: staff2Name, age: staff2Age, gender: staff2Gender, department: staff2Dept} = secondStaff;
    // 4. Log all variables in a readable format:
    //    Example output:
    //    Name: Alice, Age: 25, Gender: Female, Dept: Math
    //    Name: Bob, Age: 30, Gender: Male, Dept: Science
    console.log(`Name: ${staff1Name}, Age: ${staff1Age}, Gender: ${staff1Gender}, Dept: ${staff1Dept}`);
    console.log(`Name: ${staff2Name}, Age: ${staff2Age}, Gender: ${staff2Gender}, Dept: ${staff2Dept}`);
}

// Test the bonus exercise
BonusExercise();
