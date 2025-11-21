const TelegramBot = require('node-telegram-bot-api');

// const TOKEN = '8567444871:AAE2cuh6q8aM8I5ljaMfLRo8L78a5kOSefk'


console.log(process.env.BOT_TOKEN);
// We setup an environment variable called BOT_TOKEN that contains the bot token
// now wheneever we push code in githuv or anywhere , the API key
// Will not be exposed in the code

// confguring env
const dotenv = require('dotenv');
dotenv.config();

console.log(process.env.TELEGRAM_TOKEN);


const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { polling: true });
const axios = require('axios');

bot.on('message', (msg) => {
    console.log("Message Received by bot: ", msg);

});

bot.onText(/\/joke/, async (msg) => {
    const joke = await axios.get('http://www.official-joke-api.appspot.com/random_joke');


    const setup = joke.data.setup;
    const punchline = joke.data.punchline;

    bot.sendMessage(msg.chat.id, `Setup:  ${setup}\nPunchline:  ${punchline}`);

});