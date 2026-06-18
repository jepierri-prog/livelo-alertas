const cron = require("node-cron");
const { exec } = require("child_process");

cron.schedule(

  "0 * * * *",

  () => {

    console.log(
      "🔄 Rodando sync..."
    );

    exec(

      "node sync.js",

      (error, stdout, stderr) => {

        if (error) {

          console.error(error);

          return;

        }

        console.log(stdout);

      }

    );

  }

);

console.log(
  "⏰ Scheduler iniciado"
);