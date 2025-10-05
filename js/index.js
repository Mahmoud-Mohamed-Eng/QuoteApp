var qu = [
    {
        'quote': `Don’t walk in front of me… I may not follow
Don’t walk behind me… I may not lead
Walk beside me… just be my friend`,
        'author': 'Albert Camus',
    },

    {
        'quote': `I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my bes`,
        'author': 'Marilyn Monroe',
    },

    {
        'quote': 'To live is the rarest thing in the world. Most people exist, that is al',
        'author': 'Oscar Wilde',
    },

    {
        'quote': `You've gotta dance like there's nobody watching,
Love like you'll never be hurt,
Sing like there's nobody listening,
And live like it's heaven on earth `,
        'author': 'William W. Purkey',
    },

    {
        'quote': 'Without music, life would be a mistake',
        'author': 'Friedrich Nietzsche',
    },
]

function getQuot() {
    var rand = Math.floor(Math.random() * qu.length);

    document.querySelector('#quote').textContent = `\"${qu[rand].quote}\"`;
    document.querySelector('#author').textContent = `--${qu[rand].author}`;
}