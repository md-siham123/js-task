/**
 * if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
 */
const myMark = 85;
const friendMark = 45;
if (myMark>80){
    console.log("You can see your friend score");

    if(friendMark>80){
        console.log("Go for a lunch");

    }
    else if(friendMark <80  && friendMark>=60){
        console.log("Good luck for next time my friend");
    }
    else if (friendMark <60 && friendMark>=40){
        console.log("Sorry,I can not seen your message");
    }
    else if (friendMark<40){
        console.log("I block you my friend");
    }
}
else{
    console.log("Go home and act you are sad");
}

