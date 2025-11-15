let output="";
for (let num=1;num<=20;num++){
    let isPrime =true;
    if(num<2){
        isPrime=false;
    }
    else{
        for(let i=2; i<num;i++){
            if(num%i===0){
            isPrime=false;
            break;
        }
        }
    }
    if(isPrime){
        output+=num+" is prime.<br>";
    }
    else{
        output+=num+" is not prime.<br>";
    }
}
document.getElementById("result").innerHTML=output;

