// ex1
const Exercise1 = () => {

    let person = ["John", "Smith", 20] 
    // 2. use array destructuring to unpack 'person' into:
    //    - fname
    //    - lname
    //    - age
    let [fname, lname, age] = person;
    // 3. display fname, lname, and age in the console
    console.log(`First Name : ${fname}\nLast Name : ${lname}\n Age : ${age}`);
}

// Call the function to test
// Exercise1();


// ex2
const Exercise2 = (name, age, gender) => {

    // 1. create a variable named 'staff' as an array containing the 3 parameters
    let staff = [name , age, gender];
    // 2. use array destructuring to unpack 'staff' into:
    //    - staff_name
    //    - staff_age
    //    - staff_gender
    let [staff_name, staff_age, staff_gender] = staff;
    // 3. display staff_name, staff_age, and staff_gender in the console
    console.log(`Staff Name : ${staff_name}\n Staff Age : ${staff_age}\n Staff Gender : ${staff_gender}`);
}

// Call the function with sample data
// Exercise2("Alice", 25, "Female");


// ex3
const Exercise3 = (firstname, lastname, age) => {

    // 1. create a variable named 'employee' as an array containing:
    //    - the full name by combining firstname and lastname
    //    - the age
    let fullName = firstname.concat(" " + lastname);
    let employee = [ fullName, age];
    // 2. use array destructuring to unpack 'employee' into:
    //    - fullname
    //    - employee_age
    //    - gender (with default value "Male")
    let [fullname, employee_age, gender = "male"] = employee;
    // 3. add the gender value into the 'employee' array using .push()
    employee.push(gender);
    // 4. display fullname, employee_age, and gender in console
    console.log(`Fullname : ${fullname}\nAge : ${employee_age}\nGender : ${gender}`);

}

// Call the function with sample data
Exercise3("Duo", "Sarth", 19);