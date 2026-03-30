// 2 Constructor not allowed

class Demo
{
    constructor()
    {
        this.No1 = 0;
        this.No2 = 0;

        console.log("Inside parameterized Constructor");
    }

    constructor(A,B)
    {
        this.No1 = A;
        this.No2 = B;

        console.log("Inside default Constructor");
    }
}

function main()
{
    let obj1 = new Demo();
    let obj2 = new Demo(10,20);
}

main();