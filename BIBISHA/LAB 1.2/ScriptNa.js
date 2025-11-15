function SumOfNaturalNumbers(num1, num2) {
    let sum = 0;

    if (num1 > num2) {
        [num1, num2] = [num2, num1];
    }
    for (let i = num1; i <= num2; i++) {
        sum += i;
    }
    document.write("Sum of " + num1 + " and " + num2 + " is: " + sum);
}

SumOfNaturalNumbers(2, 1);