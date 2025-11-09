document.addEventListener('DOMContentLoaded',()=>{

    const btn=document.querySelector('.submitOtp');
    const inputArea=document.querySelector('.otpInput');
    const para=document.querySelector('.otpHere');
    let num=[];

    function getRandomNumber(count=2,min=10000,max=1000000){
        for(let i=0;i<count;i++){
            const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
            num.push(randomNum);
        }
        para.innerHTML=num[0];
    }

    getRandomNumber();
    btn.addEventListener('click',()=>{
        if(inputArea.value==''){
            alert("Write OTP!");
        } else{
            if(inputArea.value==num[0]){
                alert("Successfully Login")
                inputArea.value='';
            } else{
                alert("Invalid OPT! Try Again");
            }
        }
    });

});
