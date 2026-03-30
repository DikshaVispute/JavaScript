function Maximum(Brr)
{
    let iCnt = 0;
    let Max = 0;

    for(iCnt = 0; iCnt < Brr.length; iCnt++)
    {
        if((Brr[iCnt]) > Max)
        {
            Max = Brr[iCnt];
        }
    }
    return Max;
}

function main()
{
    let iRet = 0;
    const Arr = [10,20,30,40,50];

    iRet = Maximum(Arr);  

    console.log("Maximun element is : ",iRet);
}

main();