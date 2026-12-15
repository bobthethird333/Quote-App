/******************
   Quote Array
******************/

let quotes = [
    {
        quote:"All fruitfulness flows from intimacy.", source: 'Heidi Baker', citation: 'Always Enough: Gods Miraculous Provision among the Poorest Children on Earth', year: 2003
    },
    {
        quote:"It will be necessary for you to intentionally set aside time each day to go before the Lord for revelation and insight as well as to stay in alignment with the heart of God", source: 'John Mullinde', citation: 'The Wake-Up Call', year: 2012
    },
    {
        quote:"When wisdom wins your heart and revelation breaks in, true pleasure enters your soul.", source: 'Brian Simmons', citation: 'Proverbs: Wisdom from Above (The Passion Translation)', year: 2014
    },
    {
        quote:"You have authority over any storm you can sleep in.", source: 'Bill Johnson', citation: 'Manifest Presence: Expecting a Supernatural Encounter with God', year: 2011
    },
    {
        quote:"The Great Commandment to love must come before the Great Commission to do.", source: 'Randy Clark', citation: 'Power, Holiness, and Evangelism: Rediscovering Gods Pure Power and Total Love for the World', year: 2004
    },
    {
        quote:"It is not great men who change the world, but weak men in the hands of a great God.", source: 'Brother Yun', citation: 'The Heavenly Man: The Remarkable True Story of Chinese Christian Brother Yun', year: 2002
    },
    {
        quote:"The person who suffers is he who never experiences God's intimate presence", source: 'Brother Yun', citation: 'The Heavenly Man: The Remarkable True Story of Chinese Christian Brother Yun', year: 2002
    },
];

/***********************************
      getRandomQuote Function
***********************************/

    function getRandomQuote () {
        let randomNum = Math.floor (Math.random()*quotes.length);
        let randomQuote = quotes[randomNum];
        return randomQuote;
    }

/***********************************
      printQuote Function
***********************************/
    
    function printQuote() {
    let randomQuote = getRandomQuote();
    let quoteBox = document.getElementById("quote-box");

    let html = `<p class="quote"> ${randomQuote.quote}</p>
                <p class="source"> ${randomQuote.source}
                <span class="citation"> ${randomQuote.citation}</span>
                `;
    if (randomQuote.year != 'unkown'){
        html += `<span class="year"> ${randomQuote.year}</span>`
    }
    html += `</p>`;
    quoteBox.innerHTML = html;
    return document.body.style.backgroundColor =getColor();
}

// Create random Color backgrounds on each click
    
function getColor() {
        let r = Math.floor(Math.random()*256);
        let g = Math.floor(Math.random()*256);
        let b = Math.floor(Math.random()*256);

        let rgbColor = `rgb(${r}, ${g}, ${b})`
        return (rgbColor);
    }

// Create automatic timer for every 5 secs

    let timer = setInterval(printQuote, 5000);

document.getElementById('load-quote').addEventListener("click", printQuote, false);


