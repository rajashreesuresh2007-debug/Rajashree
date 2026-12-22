//task1
function caseSwap(){
    let qam=document.getElementById("string").value;
    let m= qam.toUpperCase();
    let n= qam.toLowerCase();
    document.getElementById("t1").innerHTML="<h4>Uppercase "+m+"</h4>" ;
    document.getElementById("t12").innerHTML="<h4>Lowercase "+n+"</h4>" 
}

//task2
function check() {
    let str = document.getElementById("str1").value;
    let num = document.getElementById("n1").value;

    if (str.includes(num)) {
        document.getElementById("t2").innerHTML = "<h4>The word is present</h4>";
    } else {
        document.getElementById("t2").innerHTML = "<h4>The word is not present</h4>";
    }
}

//task3
function num(){
    let nim= Number(document.getElementById("num3").value);
    let nam= Math.floor(nim);
    let nem= Math.round(nim);
    let nom= Math.ceil(nim);
      
    document.getElementById("t3").innerHTML=
       `Floor Number: ${nam} 

        Round Number: ${nem}

        Ceil Number: ${nom}
    `

}


//task4
function gen(){
    let man= Math.random();
    let lev= man*10;
    let len= Math.floor(lev);
    document.getElementById("t4").innerHTML="<h4>The random number :"+len+"</h4>";
}
console.log(Math.random());


//task5
 
function array() {
    let arr = [
        Number(document.getElementById("array").value),
        Number(document.getElementById("array1").value),
        Number(document.getElementById("array2").value),
        Number(document.getElementById("array3").value),
        Number(document.getElementById("array4").value)
    ];

    let result = "Original Array: [" + arr + "]<br>";

    // Add a number
    arr.push(60);
    result += "After push(60): [" + arr + "]<br>";

    // Remove the last number
    arr.pop();
    result += "After pop(): [" + arr + "]<br>";

    // Sort in ascending order
    arr.sort((a, b) => a - b);
    result += "After sort(): [" + arr+ "]";

    document.getElementById("a1").innerHTML = result;
}

// let arr=[10,30,4,24,89]
// console.log(arr);

// // 24

// console.log(arr[3]);
// arr[3]=100

// console.log(arr[3]);

// console.log(arr);

// arr.push(70)
// console.log(arr);

// // remove last value
// arr.pop()
// console.log(arr);

 
