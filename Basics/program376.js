// 2 Constructor not allowed

class Arithmetic
{
    constructor(A,B)
    {
        this.No1 = A;
        this.No2 = B;

        console.log("Inside default Constructor");
    }

    Addition()
    {
        return this.No1 + this.No2;
    }

    Substraction()
    {
        return this.No1 - this.No2;
    }

    Multiplication()
    {
        return this.No1 * this.No2;
    }

    Division()
    {
        return this.No1/this.No2;
    }
}

function main()
{
    let Ret =  0;
    let obj = new Arithmetic(11,10);

    Ret = obj.Addition();
    Ret = obj.Substraction();
    Ret = Multiplication();
    Ret = Division();

    console.log("Addition is : ",Ret);
    console.log("Substrtion is : ",Ret);

}

main();