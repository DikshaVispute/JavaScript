
function CheckPerfect(no)
{
    let iCnt = 0;
    let iSum = 0;

    for(iCnt = 1; iCnt <= no; iCnt++)
    {
        if((no % iCnt) == 0)
        {
            iSum = iSum + iCnt;
        }
    }

    if(iSum == no)
    {
        return true;
    }
    else
    {
        return false;
    }
}

function main()
{
    let iValue = 28;
    let bRet = false;
    
    if(bRet == true)
    {
        console.log(`${iValue} is a perfect number`);
    }
    else
    {
        console.log(`${iValue} is not a perfect number`);
    }

    bRet = CheckPerfect(iValue);
}

main();  


