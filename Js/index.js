
//select HTML elements 
var buttonQuote = document.getElementById("btnquote");
var quoteText = document.getElementById("quotetext");
var quoteAuthor = document.getElementById("author")


//variabes
var quoteList = [
{quote:"”Be yourself; everyone else is already taken.”" ,author:"― Oscar Wilde" },
{quote:"”I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”" ,author:"―Marilyn Monroe" },
{quote:"”So many books, so little time.”" ,author:"―Frank Zappa"},
{quote:"“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”" ,author:"―Albert Einstein"},
{quote:"“A room without books is like a body without a soul.”" ,author:"―Marcus Tullius Cicero"},
{quote:"“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”" ,author:"―Bernard M. Baruch"},
];

var preNum = -1;



//functions
function showQuote(){
    var randomNum;
    do{
        /*to get the random number from our array and show the number 
            at least once before the condition 
        */
        randomNum = Math.floor(Math.random()*quoteList.length);

      //when the loop finishes a new random number is found
    }while (randomNum === preNum)

        
        preNum = randomNum;
    

         //display the quote in HTML
         quoteText.innerHTML = quoteList[randomNum].quote; 
         quoteAuthor.innerHTML = quoteList[randomNum].author;
}
