const fs = require("fs");
const axios = require("axios");

async function sendPush(

  title,

  message

) {

  try {

    await axios.post(

      "https://api.onesignal.com/notifications",

      {

        app_id:

          "f8f1c69b-8dfb-48ef-b3f9-1a99ca1922ec",

        included_segments: [

          "Subscribed Users"

        ],

        headings: {

          en: title

        },

        contents: {

          en: message

        }

      },

      {

        headers: {

          Authorization:

            "process.env.ONESIGNAL_API_KEY",

          "Content-Type":

            "application/json"

        }

      }

    );

    console.log(
      "✅ Push enviado"
    );

  } catch (error) {

    console.error(

      "❌ Erro OneSignal",

      error.response?.data ||
      error.message

    );

  }

}

async function sendTelegram(

  message

) {

  try {

    await axios.post(

      "https://api.telegram.org/bot8788695195:AAH-RCM-hXiyWPtXQnnAjS0dKJCRYT3rbhY/sendMessage",

      {

        chat_id:
          "8697295112",

        text:
          message

      }

    );

    console.log(
      "✅ Telegram enviado"
    );

  } catch (error) {

    console.error(
      "❌ Erro Telegram",
      error.message
    );

  }

}

async function syncPromotions() {

  let previousPromotions = [];

  if (fs.existsSync("promotions.json")) {

    previousPromotions = JSON.parse(
      fs.readFileSync("promotions.json")
    );

  }

  let notifiedChanges = [];

  if (fs.existsSync("notified.json")) {

    notifiedChanges = JSON.parse(
      fs.readFileSync("notified.json")
    );

  }

  const dailySummary = [];

  const promotions = JSON.parse(

    fs.readFileSync(
      "livelo-promotions.json"
    )

  );

  const activePromotions = promotions.filter(
    (promo) => promo.active
  );

  const immediatePushes = [];

  activePromotions.forEach((promo) => {

    const previous = previousPromotions.find(
      (item) => item.partner === promo.partner
    );

    const alreadyNotified = notifiedChanges.includes(
      `${promo.partner}-${promo.newPoints}`
    );

    if (
      previous &&
      previous.newPoints === promo.newPoints
    ) {

      return;

    }

    if (alreadyNotified) {

      return;

    }

    const multiplier =
      promo.newPoints / promo.oldPoints;

    const isAggressive =
      multiplier >= 10;

    const promotionData = {

      partner: promo.partner,

      oldPoints: promo.oldPoints,

      newPoints: promo.newPoints,

      startsAt: promo.startsAt,

      endsAt: promo.endsAt

    };

    if (isAggressive) {

      immediatePushes.push(
        promotionData
      );

    } else {

      dailySummary.push(
        promotionData
      );

    }

    notifiedChanges.push(
      `${promo.partner}-${promo.newPoints}`
    );

  });

  fs.writeFileSync(
    "promotions.json",
    JSON.stringify(
      activePromotions,
      null,
      2
    )
  );

  fs.writeFileSync(
    "notified.json",
    JSON.stringify(
      notifiedChanges,
      null,
      2
    )
  );

  fs.writeFileSync(
    "daily-summary.json",
    JSON.stringify(
      dailySummary,
      null,
      2
    )
  );

  console.log(
    "\n🚨 PUSHES IMEDIATOS:\n"
  );

  if (immediatePushes.length === 0) {

    console.log(
      "Nenhum push imediato"
    );

  } else {

    for (const promo of immediatePushes) {

      console.log(`
🚨 ${promo.partner}

de ${promo.oldPoints} para ${promo.newPoints}
      `);

      let emoji = "⚪";

      if (promo.newPoints >= 10) {

        emoji = "🟢";

      } else if (
        promo.newPoints >= 5
      ) {

        emoji = "🟡";

      }

      await sendPush(

        `${emoji} +Pontos na ${promo.partner}`,

        `→ de ${promo.oldPoints} para ${promo.newPoints} pontos por real`

      );

      const users = JSON.parse(
        fs.readFileSync(
          "users.json"
        )
      );

      users.forEach(async (user) => {

        const followsPartner =
          user.partners.includes(
            promo.partner
          );

        if (!followsPartner) {

          return;

        }

        await sendTelegram(

          `🔥 ${promo.partner}\n` +

          `de ${promo.oldPoints} para ${promo.newPoints} pontos por real`

        );

      });

      console.log(
        `✅ Push enviado: ${promo.partner}`
      );

    }

  }

  console.log(
    "\n🕘 RESUMO DAS 9H:\n"
  );

  if (dailySummary.length === 0) {

    console.log(
      "Nenhuma promoção no resumo"
    );

  } else {

    let summaryText = "";

    dailySummary.forEach((promo) => {

      console.log(`
🔥 ${promo.partner}

de ${promo.oldPoints} para ${promo.newPoints}
      `);

      summaryText +=
        `• ${promo.partner}: ` +
        `${promo.oldPoints} → ${promo.newPoints} pts/real\n`;

    });

    await sendPush(

      "🕘 Resumo Livelo — Promoções do dia",

      summaryText

    );

    console.log(
      "\n✅ Resumo enviado\n"
    );

  }

  console.log(
    "\n✅ Sincronização finalizada\n"
  );

}

syncPromotions();