function Minimum(Brr)
{
    let iCnt = 0;
    let Min = 0;

    for(iCnt = 0, Min = Brr[0]; iCnt < Brr.length; iCnt++)
    {
        if((Brr[iCnt]) < Min)
        {
            Min = Brr[iCnt];
        }
    }
    return Min;
}

function main()
{
    let iRet = 0;
    const Arr = [10,20,30,40,50];

    iRet = Minimum(Arr);  

    console.log("Minimun element is : ",iRet);
}

main();