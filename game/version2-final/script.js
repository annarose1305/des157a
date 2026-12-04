(function(){
    'use strict';
    console.log('reading JS');

    const startGame = document.querySelector('#startgame');
    const gameControl = document.querySelector('#gamecontrol');
    const game = document.querySelector('#game');
    const score = document.querySelector('#score');
    const score1 = document.querySelector('#score1');
    const score2 = document.querySelector('#score2');
    const actionArea = document.querySelector('#actions');

    const sound = document.querySelector('audio')
    const music= document.querySelector('#piano')
    const playMusic = document.querySelector('#play')

    playMusic.addEventListener('click', function(){
        if (music.paused){
            music.play();
        } else{
            music.pause();
        }
    })

    const gameData = {
        dice1: ['die1.1.png', 'die1.2.png', 'die1.3.png', 
            'die1.4.png', 'die1.5.png', 'die1.6.png'],
        dice2: ['die2.1.png', 'die2.2.png', 'die2.3.png', 
            'die2.4.png', 'die2.5.png', 'die2.6.png'],
        players: ['player 1', 'player 2'],
        score: [0, 0],
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        gameEnd: 29
    };

    startGame.addEventListener('click', function(event){
        event.preventDefault();

        const player1 = document.querySelector('#player1').value;
        const player2 = document.querySelector('#player2').value;
        const target = document.querySelector('#target').value;

        if (player1 == ''){
            document.querySelector('#player1').focus();
        } else if (player2 == ''){
            document.querySelector('#player2').focus();
        }
        else if (target == ''){
            document.querySelector('#target').focus();
        }
        else {
            //document.querySelector('#overlay').className='showing';
            gameData.players = [player1, player2];
            gameData.gameEnd = target - 1;
            document.querySelector('.player1').innerHTML = player1;
            document.querySelector('.player2').innerHTML = player2;
            document.querySelector('#target').value = '';

            gameData.index = Math.round(Math.random());
            console.log(gameData.index);

            document.querySelector('#overlay1').className = 'hidden';

            gameControl.innerHTML += '<button id="quit">Quit game</button>';

            document.querySelector('#quit').addEventListener('click', function(){
                location.reload();
            });

            setUpTurn();
        } 
    });

    function setUpTurn(){
        game.innerHTML = `<p>Roll the dice for ${gameData.players[gameData.index]}</p>`;
        actionArea.innerHTML = '<button id="roll">Roll the Dice</button>';
        document.querySelector('#roll').addEventListener('click', function(){

            throwDice();
        });
    }

    function throwDice(){
        sound.play();
        actionArea.innerHTML = '';
        gameData.roll1 = Math.floor(Math.random()*6)+1;
        gameData.roll2 = Math.floor(Math.random()*6)+1;
        game.innerHTML = `<p>Roll the dice for ${gameData.players[gameData.index]}</p>`
        game.innerHTML += `<img src="images/${gameData.dice1[gameData.roll1-1]}"> <img src = "images/${gameData.dice2[gameData.roll2-1]}">`;
        gameData.rollSum = gameData.roll1 + gameData.roll2;

        if (gameData.rollSum === 2){
            game.innerHTML += '<p>Oh no! You got snake eyes!</p>';

            gameData.score[gameData.index] = 0;

            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            setTimeout(setUpTurn,3000);

            showCurrentScore();
        } 
        else if (gameData.roll1 === 1 || gameData.roll2 === 1){

            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            game.innerHTML += `<p>Sorry, one of your rolls was a one, switching to ${gameData.players[gameData.index]}</p>`;
            setTimeout(setUpTurn, 3000);
        } 
        else{
            gameData.score[gameData.index] = gameData.score[gameData.index] + gameData.rollSum;
            actionArea.innerHTML = '<button id="rollagain">Roll again</button> <button id="pass">Pass</button>'

            document.querySelector('#rollagain').addEventListener('click', function(){
                throwDice();
            });
            document.querySelector('#pass').addEventListener('click', function(){
                gameData.index ? (gameData.index = 0) : (gameData.index = 1);
                setUpTurn();
            });
        }
        showCurrentScore()
        checkWinningCondition()
    }

    function checkWinningCondition(){
        if(gameData.score[gameData.index] > gameData.gameEnd){
            score.innerHTML = `<p>${gameData.players[gameData.index]} wins!</p>`;
            actionArea.innerHTML = '';
            document.querySelector('#quit').innerHTML = 'Start a new game?';
        } else {
            showCurrentScore();
        }
    } 

    function showCurrentScore(){
        score1.innerHTML = `<p class="score_amt">${gameData.score[0]}</p>`;
        score2.innerHTML = `<p class="score_amt">${gameData.score[1]}</p>`;

    }
  
    // overlay
    document.querySelector('.open').addEventListener('click', function(event){
        event.preventDefault();
        document.querySelector('#overlay').className='showing';
    });

    document.querySelector('.close').addEventListener('click', function(event){
        event.preventDefault();
        document.querySelector('#overlay').className='hidden';
    });

    document.addEventListener('keydown', function(event){
        if(event.key === 'Escape'){
            document.querySelector('#overlay').className ='hidden';
        }
    });
})();