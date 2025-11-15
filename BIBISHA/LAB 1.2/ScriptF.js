let value=prompt("Enter a number:");
value=parseInt(value);
if(isNaN(value) || value<0){
    document.getElementById("message").innerHTML="Enter a positive number.";
}
else{
    let number=[];
    for(let i=1;i<=value;i++){
        number.push(i);
    }
    let fact=1;
    for(let index in number){
        fact*=number[index];
    }
    document.getElementById("message").innerHTML = `Factorial of ${value} is: ${fact}`;

}