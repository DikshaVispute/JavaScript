Addition = (A, B) => A + B ;      // fat arrow function

/*function Addition(A, B)
{
    return A + B;
}*/

function main()
{
    let Ret = 0;

    Ret = Addition(10,11);      // 10 + 11 // Inline function

    console.log("Addition is : ",Ret);
}

main();