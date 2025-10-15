const  cardArray = [
       {
         name :'hippo',
         icon:'<i class="fa-solid fa-hippo"></i>'
       },
       {
         name :'dog',
         icon:'<i class="fa-solid fa-dog"></i>'
       },
       {
         name :'cow',
         icon:'<i class="fa-solid fa-cow"></i>'
       },
       {
         name :'paw',
         icon:'<i class="fa-solid fa-paw"></i>'
       },
       {
         name :'fish',
         icon:'<i class="fa-solid fa-fish-fins"></i>'
       },
       {
         name :'feather',
         icon:'<i class="fa-solid fa-feather"></i>'
       },
       {
         name :'hippo',
         icon:'<i class="fa-solid fa-hippo"></i>'
       },
       {
         name :'dog',
         icon:'<i class="fa-solid fa-dog"></i>'
       },
       {
         name :'cow',
         icon:'<i class="fa-solid fa-cow"></i>'
       },
       {
         name :'paw',
         icon:'<i class="fa-solid fa-paw"></i>'
       },
       {
         name :'fish',
         icon:'<i class="fa-solid fa-fish-fins"></i>'
       },
        {
         name :'feather',
         icon:'<i class="fa-solid fa-feather"></i>'
       },
       
]; 

  let flipcards = [];
  let matchpairs =0;

shaffulecard();

 const gameboard =document.getElementById('gameboard');


 dispalycard();

function shaffulecard(){
     for(let  i=cardArray.length-1;i>=0;i--){
         const randindex=Math.floor(Math.random()*(i+1));   
         [cardArray[i],cardArray[randindex]]=[cardArray[randindex],cardArray[i]];
     }
}

function dispalycard(){
 cardArray.forEach((curr,index,arr) =>{
       const  card = document.createElement('div');
    gameboard.append(card);
    card.setAttribute('id',index);
    card.classList.add('cardback');
    card.classList.add('active');
    card.addEventListener('click',flipcard)
 })
}

function flipcard(){
    if(flipcards.length<2 && this.classList.contains('active')){
    let cardid = this.getAttribute('id');
    flipcards.push(this);
    this.classList.remove('cardback');
    this.innerHTML=cardArray[cardid].icon;
    }
    if(flipcards.length ==2){
       setTimeout( checkmatch,1000);
    }
}

function checkmatch(){
    const cardid1 =flipcards[0].getAttribute('id');
    const cardid2 =flipcards[1].getAttribute('id');

    if (cardArray[cardid1].name === cardArray[cardid2].name){
        flipcards[0].style.border = 'none';
        flipcards[0].style.backgroundColor ='lightgoldenrodyellow  ';
        flipcards[0].innerHTML="";
        flipcards[0].classList.remove('active');
        flipcards[1].style.border = 'none';
        flipcards[1].style.backgroundColor ='lightgoldenrodyellow';
        flipcards[1].innerHTML="";
        flipcards[1].classList.remove('active');
        matchpairs++;
        checkgameover();
    }
 
    else{
        flipcards[0].innerHTML="";
        flipcards[0].classList.add('cardback');
        flipcards[1].innerHTML="";
        flipcards[1].classList.add('cardback');
    }
    flipcards =[];
}

function checkgameover(){
    if(matchpairs==cardArray.length/2){
        while(gameboard.firstChild){
            gameboard.removeChild(gameboard.firstChild)
        }
        gameboard.innerHTML="you Won";
        gameboard.classList.remove('game');
        gameboard.classList.add('youwon');
    }
}

const restartBtn = document.getElementById('restartBtn');
restartBtn.addEventListener('click', restartGame);

function restartGame(){
    gameboard.innerHTML = "";
    flipcards = [];
    matchpairs = 0;
    shaffulecard();
    dispalycard();
    gameboard.classList.remove('youwon');
    gameboard.classList.add('game');
}

function flipcard(){
    let cardid = this.getAttribute('id');

    // prevent clicking the same card twice
    if (flipcards.length === 1 && flipcards[0].getAttribute('id') === cardid) {
        return;
    }

    if(flipcards.length < 2 && this.classList.contains('active')){
        flipcards.push(this);
        this.classList.remove('cardback');
        this.innerHTML = cardArray[cardid].icon;
    }

    if(flipcards.length == 2){
        setTimeout(checkmatch, 1000);
    }
}
