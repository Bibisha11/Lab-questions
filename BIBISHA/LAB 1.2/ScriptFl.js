let fruits=["Apple","Banana","Mango"];
let output="";
for (let fruit of fruits){
    output+=fruit+"<br>";
}
document.getElementById("result").innerHTML=output;
