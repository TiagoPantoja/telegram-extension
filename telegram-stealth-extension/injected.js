(function() {
    console.log("Extension loaded");

    if (!window.webpackChunktelegram_web_a) {
        console.log("Telegram Webpack not found");
        return;
    }

    console.log("Webpack found");

    window.webpackChunktelegram_web_a.push([
        ['stealth_debug_id'],
        {},
        (require) => {
            console.log("Hooked into Webpack");

            window.TelegramModules = require.c;

            const count = Object.keys(window.TelegramModules).length;
            console.log(`Modules ${count} are accessible via TelegramModules`);
        }
    ]);
})();