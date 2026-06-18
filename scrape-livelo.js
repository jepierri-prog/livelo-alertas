const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs");

async function scrapeLivelo() {

  console.log(
    "\n🔎 Buscando promoções da Livelo...\n"
  );

  const url =
    "https://www.livelo.com.br/juntar-pontos/todos-os-parceiros";

  const response = await axios.get(url);

  const $ = cheerio.load(
    response.data
  );

  const promotions = [];

  const images = $("img").toArray();

  for (const el of images) {

    const alt =
      $(el).attr("alt");

    if (!alt) {

      continue;

    }

    if (
      !alt.toLowerCase().includes("logo")
    ) {

      continue;

    }

    const partner =
      alt
        .replace(/logo/gi, "")
        .replace(/-/g, "")
        .trim();

    const card =
      $(el).closest("a");

    const cardText =
      card.text();

    const link =
      card.attr("href");

    if (!link) {

      continue;

    }

    const pointsMatch =
      cardText.match(
        /(\d+)\s+pontos?\s+por\s+R\$\s*1/i
      );

    if (!pointsMatch) {

      continue;

    }

    const points =
      Number(pointsMatch[1]);

    let startsAt = "Hoje";

    let endsAt = "Em breve";

    try {

      const promoResponse =
        await axios.get(
          `https://www.livelo.com.br${link}`
        );

      const promoHtml =
        promoResponse.data;

      const validityMatch =
        promoHtml.match(
          /Campanha válida de\s*(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2})\s*(até|a)\s*(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2})/i
        );

      if (validityMatch) {

        startsAt =
          validityMatch[1];

        endsAt =
          validityMatch[3];

      }

    } catch (error) {

      console.log(
        `⚠️ Não foi possível abrir ${partner}`
      );

    }

    promotions.push({

      partner,

      oldPoints: 1,

      newPoints: points,

      active: true,

      startsAt,

      endsAt,

      link:
  link.startsWith("http")
    ? link
    : `https://www.livelo.com.br${link}`

    });

    console.log(
      `✅ ${partner} — ${points} pts`
    );

  }

  const uniquePromotions =
    promotions.filter(
      (promo, index, self) =>
        index ===
        self.findIndex(
          (p) =>
            p.partner ===
            promo.partner
        )
    );

  fs.writeFileSync(
    "livelo-promotions.json",

    JSON.stringify(
      uniquePromotions,
      null,
      2
    )
  );

  console.log(
    "\n✅ Promoções encontradas:\n"
  );

  console.log(
    uniquePromotions
  );

}

scrapeLivelo();