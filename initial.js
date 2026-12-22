// demo
function disp(){
    document.getElementById("hello").textContent="Rajashree";
}

// task1
// let num= Number(prompt("Enter a number:"))

function dip(){
  let num= Number(document.getElementById("ip").value);
if(num>0){
    document.getElementById("t1").innerHTML="Positive number";
    console.log("Positive number")
}
else{
    document.getElementById("t1").innerHTML="Negative number";
}
}

// task2
// voting eligibility
function checkVotingEligibility(){
    let age=Number(document.getElementById("ageInput").value);
    if(age >= 18){
        document.getElementById("votingResult").innerHTML="<h3>Eligible to Vote</h3>";
    } else {
        document.getElementById("votingResult").innerHTML="<h3>Not Eligible to Vote</h3>";
    }
}

//task3
function checkEvenOdd(){
    let num= Number(document.getElementById("evenOddInput").value);
    if(num % 2 == 0){
        document.getElementById("evenOddResult").innerHTML="<h3>Even Number</h3>";
    } else {
        document.getElementById("evenOddResult").innerHTML="<h3>Odd Number</h3>";
    }
}

//task4
function classifyNumber(){
    let num= Number(document.getElementById("numberInput").value);
    if(num > 0){
        document.getElementById("classificationResult").innerHTML="<h3>Positive Number</h3>";
    } else if(num < 0){
        document.getElementById("classificationResult").innerHTML="<h3>Negative Number</h3>";
    } else {
        document.getElementById("classificationResult").innerHTML="<h3>Zero</h3>";
    }
}

//task5
function determineGrade(){
    let marks= Number(document.getElementById("marksInput").value);
    if(marks >= 80){
        document.getElementById("gradeResult").innerHTML="<h3>A</h3>";
    } else if(marks >= 60){
        document.getElementById("gradeResult").innerHTML="<h3>B</h3>";
    } else if(marks >= 40){
        document.getElementById("gradeResult").innerHTML="<h3>C</h3>";
    } else {
        document.getElementById("gradeResult").innerHTML="<h3>F</h3>";
    }
}

//task6
function findLargest(){
    let num1= Number(document.getElementById("num1Input").value);
    let num2= Number(document.getElementById("num2Input").value);
    if(num1 > num2){
        document.getElementById("largestResult").innerHTML="<h3>First number is largest</h3>";
    } else if(num2 > num1){
        document.getElementById("largestResult").innerHTML="<h3>Second number is largest</h3>";
    } else {
        document.getElementById("largestResult").innerHTML="<h3>Both numbers are equal</h3>";
    }
}

//task7
function validateLogin(){
    let name= document.getElementById("usernameInput").value;
    let password= document.getElementById("passwordInput").value;
    if (name == "admin"){
        document.getElementById("loginResult").innerHTML="<h3>Login Successful</h3>";
            if(password == "admin123"){
                document.getElementById("loginResult").innerHTML="<h3>Login Successful</h3>";
            }
    } else {
        document.getElementById("loginResult").innerHTML="<h3>Login Failed</h3>";
    }
}

//task8
function checkRange(){
   let range= Number(document.getElementById("rangeInput").value);
    if(range>0){
      document.getElementById("rangeResult").innerHTML="<h3>Positive Number</h3>";
      if(range<=50){
        document.getElementById("rangeResult").innerHTML="<h3>Number is below or equal to 50</h3>";
      }
    }
    else{
        document.getElementById("rangeResult").innerHTML="<h3>Above 50</h3>";
    }
}

//task9
function classifyConsumption(){
    let consumption= Number(document.getElementById("unitsInput").value);
    if(consumption <= 100){
        document.getElementById("consumptionResult").innerHTML="<h3>Low</h3>";
    } else if(consumption <= 200){
        document.getElementById("consumptionResult").innerHTML="<h3>Medium</h3>";
    } else if(consumption <= 300){
        document.getElementById("consumptionResult").innerHTML="<h3>High</h3>";
    } else {
        document.getElementById("consumptionResult").innerHTML="<h3>Very High</h3>";
    }
}

//task10
function checkAdmissionEligibility(){
    let marks= Number(document.getElementById("admissionMarksInput").value);
    let age= Number(document.getElementById("admissionAgeInput").value);
    if(marks >= 50){
        document.getElementById("admissionResult");
        if(age >= 18){
            document.getElementById("admissionResult").innerHTML="<h3>Eligible for Admission</h3>";
        }
    } else {
        document.getElementById("admissionResult").innerHTML="<h3>Not Eligible for Admission</h3>";
    }
}