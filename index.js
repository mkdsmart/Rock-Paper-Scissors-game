function getComputerChoice(){
    x = Math.floor(Math.random()*3)
    return x
}

while(true){
    console.log('\n\n');
    console.log('######  Rock Paper Scissors game  ##########');
    console.log('0. rock');
    console.log('1. paper');
    console.log('2. scissor');
    console.log('x. exit');
    player = prompt('Choose a numer:  ')
    computer = getComputerChoice();
    if (player == 'x'){
        break;
    }
    if (player != '0' && player!=1 && player !='2'){
        console.log('Enter a valid number');
        continue;
    }
    if (player == '0' && computer == '0'){
        console.log('draw');
        continue;
    }
    else if(player == '0' && computer == '1'){
        console.log('you lose :(');
        continue;
    }
    else if(player == '0' && computer == '2'){
        console.log('you won :)');
        continue;
    }
    else if(player == '1' && computer == '0'){
        console.log('you won :)');
        continue;
    }
    else if(player == '1' && computer == '1'){
        console.log('draw');
        continue;
    }
    else if(player == '1' && computer == '2'){
        console.log('you lose :(');
        continue;
    }
    else if(player == '2' && computer == '0'){
        console.log('you lose :(');
        continue;
    }
    else if(player == '2' && computer == '1'){
        console.log('you won :)');
        continue;
    }
    else if(player == '2' && computer == '2'){
        console.log('draw');
        continue;
    }

}

