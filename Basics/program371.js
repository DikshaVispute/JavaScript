class Demo
{
    constructor(No1, No2)
    {
        this.No1 = No1;
        this.No2 = No2;

        console.log("Inside Constructor");
    }
}

function main()
{
    let obj = new Demo(10,11);

    console.log(obj.no1);
    console.log(obj.no2);
}

main();