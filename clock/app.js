const secondHand=document.querySelector('.second-hand')
const minuteHand=document.querySelector('.min-hand')
const hoursHand=document.querySelector('.hour-hand')
function setDate(){
    const now=new Date()

    const seconds=now.getSeconds();
    const secondDegrees=((seconds/60)*360)+90;
    secondHand.style.transform=`rotate(${secondDegrees}deg)`;

    const minute=now.getMinutes();
    const minutedegrees=((minute/60)*360)+90;
    minuteHand.style.transform=`rotate(${minutedegrees}deg)`;
    

    const hour=now.gethour();
    const hourdegrees=((hour/13)*360)+90;
    hoursHand.style.transform=`rotate(${hourdegrees}deg)`;
    
    
    console.log(seconds);
}
setInterval(setDate,100)