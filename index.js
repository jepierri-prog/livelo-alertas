const express = require("express");
const fs = require("fs");

const app = express();

const PORT = 3000;

app.use(express.json());

app.post("/register", (req, res) => {

  const {
    phone,
    alertType,
    partners
  } = req.body;

  if (!phone) {

    return res.status(400).json({

      success: false,
      message: "Telefone obrigatório"

    });

  }

  let users = [];

  try {

    users = JSON.parse(
      fs.readFileSync(
        "users.json",
        "utf-8"
      )
    );

  } catch {

    users = [];

  }

  const user = {

  id: Date.now(),

  phone,

  alertType,

  partners,

  createdAt:
    new Date()
      .toISOString()

};

const alreadyExists =
  users.find(
    (u) =>
      u.phone === phone
  );

if (alreadyExists) {

  return res.json({

    success: true,
    message:
      "Usuário já cadastrado"

  });

}

users.push(user);

  fs.writeFileSync(

    "users.json",

    JSON.stringify(
      users,
      null,
      2
    )

  );

  res.json({

    success: true

  });

});

app.get("/", (req, res) => {

  let promotions = [];

  try {

    promotions = JSON.parse(
      fs.readFileSync(
        "livelo-promotions.json",
        "utf-8"
      )
    );

  } catch {

    promotions = [];

  }

  const partners = [

    ...new Set(

      promotions.map(
        (promo) =>
          promo.partner
      )

    )

  ];

  res.send(`

<!DOCTYPE html>

<html lang="pt-BR">

<head>

<script src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js" defer></script>
<script>
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
      appId: "f8f1c69b-8dfb-48ef-b3f9-1a99ca1922ec",
    });
  });
</script>

<meta charset="UTF-8">

<meta
  name="viewport"
  content="
    width=device-width,
    initial-scale=1.0
  "
>

<title>
Livelo Alertas
</title>

<style>

* {

  margin: 0;
  padding: 0;
  box-sizing: border-box;

}

body {

  background: #EEE7DD;

  font-family:
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;

  color: #202020;

  min-height: 100vh;

  padding: 40px 20px;

}

.container {

  max-width: 760px;
  margin: 0 auto;

}

.hero {

  margin-bottom: 40px;

}

h1 {

  font-size: 54px;

  line-height: 1;

  letter-spacing: -2px;

  color: #432109;

  margin-bottom: 14px;

}

.subtitle {

  font-size: 18px;

  line-height: 1.5;

  color: #432109;

  opacity: 0.75;

}

.block {

  background:
    rgba(
      255,
      255,
      255,
      0.75
    );

  backdrop-filter:
    blur(12px);

  border-radius: 30px;

  padding: 28px;

  margin-bottom: 24px;

  border:
    1px solid rgba(
      255,
      255,
      255,
      0.4
    );

  box-shadow:
    0 10px 30px rgba(
      0,
      0,
      0,
      0.04
    );

}

.label {

  font-size: 15px;

  font-weight: 600;

  color: #432109;

  margin-bottom: 18px;

}

.phone {

  width: 100%;

  border: none;
  outline: none;

  background: white;

  border-radius: 18px;

  padding: 20px;

  font-size: 16px;

}

.options {

  display: flex;
  flex-direction: column;
  gap: 14px;

}

.option {

  display: flex;
  align-items: center;
  gap: 12px;

  background: white;

  padding: 18px;

  border-radius: 18px;

}

.search {

  width: 100%;

  border: none;
  outline: none;

  background: white;

  border-radius: 18px;

  padding: 18px;

  margin-bottom: 20px;

  font-size: 16px;

}

.partnerGrid {

  display: grid;

  grid-template-columns:
    repeat(
      auto-fill,
      minmax(180px, 1fr)
    );

  gap: 14px;

  max-height: 420px;

  overflow-y: auto;

}

.partnerItem {

  display: flex;

  align-items: center;

  gap: 10px;

  background: white;

  border-radius: 16px;

  padding: 16px;

  cursor: pointer;

}

.partnerName {

  font-size: 14px;

}

.counter {

  margin-top: 16px;

  font-size: 14px;

  opacity: 0.8;

}

.confirmationWrapper {

  margin-top: 28px;

}

.confirmationIntro {

  background:
    linear-gradient(
      135deg,
      #013856 0%,
      #3C609C 100%
    );

  border-radius: 30px;

  padding: 32px;

  color: white;

  box-shadow:
    0 10px 30px rgba(
      1,
      56,
      86,
      0.18
    );

}

.confirmationIntroTitle {

  font-size: 30px;

  font-weight: 700;

  line-height: 1.1;

  margin-bottom: 12px;

}

.confirmationIntroText {

  font-size: 16px;

  line-height: 1.6;

  opacity: 0.92;

  margin-bottom: 28px;

  max-width: 560px;

}

.confirmationWrapper {

  margin-top: 28px;

}

.confirmationIntro {

  background:
    linear-gradient(
      135deg,
      #013856 0%,
      #3C609C 100%
    );

  border-radius: 30px;

  padding: 32px;

  color: white;

  box-shadow:
    0 10px 30px rgba(
      1,
      56,
      86,
      0.18
    );

}

.confirmationIntroTitle {

  font-size: 30px;

  font-weight: 700;

  line-height: 1.1;

  margin-bottom: 12px;

}

.confirmationIntroText {

  font-size: 16px;

  line-height: 1.6;

  opacity: 0.92;

  margin-bottom: 28px;

  max-width: 560px;

}

.button {

  width: 100%;

  border: none;

  background: white;

  color: #013856;

  padding: 20px;

  border-radius: 20px;

  font-size: 18px;

  font-weight: 700;

  cursor: pointer;

  transition: 0.2s ease;

}

.telegramButton {

  display: block;

  margin-top: 16px;

  text-align: center;

  color: #432109;

  opacity: 0.8;

  font-size: 14px;

  text-decoration: none;

}

.button:hover {

  transform:
    translateY(-2px);

}

.confirmation {

  display: none;

  margin-top: 24px;

  background:
    rgba(
      255,
      255,
      255,
      0.12
    );

  border:
    1px solid rgba(
      255,
      255,
      255,
      0.15
    );

  border-radius: 24px;

  padding: 24px;

  backdrop-filter:
    blur(12px);

}

.confirmationTitle {

  font-size: 22px;

  font-weight: 700;

  margin-bottom: 22px;

}

.confirmationContent {

  display: flex;

  flex-direction: column;

  gap: 18px;

  margin-bottom: 24px;

}

.confirmationItem {

  display: flex;

  justify-content:
    space-between;

  align-items: center;

  gap: 20px;

  padding-bottom: 14px;

  border-bottom:
    1px solid rgba(
      255,
      255,
      255,
      0.12
    );

}

.confirmButton {

  width: 100%;

  border: none;

  background: white;

  color: #013856;

  padding: 18px;

  border-radius: 18px;

  font-size: 16px;

  font-weight: 700;

}

</style>

<script
  src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"
  defer
></script>

</head>

<body>

<div class="container">

<div class="hero">

<h1>
👀 Livelo Alertas
</h1>

<div class="subtitle">

Receba alertas de promoções
dos seus parceiros favoritos

</div>

<button
  id="enableNotifications"
  class="button"
  style="
    margin-top: 20px;
  "
>

ativar notificações 🔔

</button>

<a
  href="https://t.me/liveloalertasbot"
  target="_blank"
  class="telegramButton"
>

não recebeu notificações?
receba pelo Telegram →

</a>

</div>

<div class="block">

<div class="label">
seu telefone
</div>

<input
  type="text"
  class="phone"
  placeholder="(00) 9 0000 0000"
>

</div>

<div class="block">

<div class="label">

como você quer
receber os alertas?

</div>

<div class="options">

<label class="option">

<input
  type="radio"
  name="alertType"
  value="daily"
  checked
>

<span>
resumo geral diário
</span>

</label>

<label class="option">

<input
  type="radio"
  name="alertType"
  value="selected"
>

<span>
apenas parceiros seguidos
</span>

</label>

</div>

</div>

<div class="block">

<div class="label">

quais parceiros
você quer seguir?

</div>

<input
  type="text"
  class="search"
  placeholder="pesquisar parceiro..."
>

<div class="partnerGrid"></div>

<div class="counter">

0 parceiros selecionados

</div>

</div>

<div class="confirmationWrapper">

<div class="confirmationIntro">

<div class="confirmationIntroTitle">

tudo pronto 👍🏼

</div>

<div class="confirmationIntroText">

você receberá alertas
quando surgir uma promoção 
nos parceiros escolhidos

</div>

<button
  class="button"
  id="activateAlerts"
>

ativar alertas

</button>

<div
  class="confirmation"
  id="confirmationBox"
>

<div class="confirmationTitle">

resumo da sua seleção

</div>

<div class="confirmationContent">

<div class="confirmationItem">

<span>
telefone
</span>

<strong id="phonePreview">
-
</strong>

</div>

<div class="confirmationItem">

<span>
tipo de alerta
</span>

<strong id="alertPreview">
-
</strong>

</div>

<div class="confirmationItem">

<span>
parceiros
</span>

<strong id="partnersPreview">
-
</strong>

</div>

</div>

<button class="confirmButton">

alertas ativados 🚀

</button>

</div>

</div>

</div>

<script>

const partners =
  ${JSON.stringify(partners)};

const partnerGrid =
  document.querySelector(
    ".partnerGrid"
  );

const search =
  document.querySelector(
    ".search"
  );

const counter =
  document.querySelector(
    ".counter"
  );

const activateButton =
  document.querySelector(
    "#activateAlerts"
  );

const confirmationBox =
  document.querySelector(
    "#confirmationBox"
  );

const phoneInput =
  document.querySelector(
    ".phone"
  );

phoneInput.addEventListener(
  "input",
  (e) => {

    e.target.value =
      e.target.value
        .replace(/\D/g, "")
        .slice(0, 11);

  }
);

let selectedPartners = [];

function renderPartners(list) {

  partnerGrid.innerHTML = "";

  const searchValue =
    search.value
      .trim()
      .toLowerCase();

  let orderedList = [...list];

  if (!searchValue) {

    orderedList.sort((a, b) => {

      const aSelected =
        selectedPartners.includes(a);

      const bSelected =
        selectedPartners.includes(b);

      if (
        aSelected &&
        !bSelected
      ) {

        return -1;

      }

      if (
        !aSelected &&
        bSelected
      ) {

        return 1;

      }

      return a.localeCompare(b);

    });

  }

  orderedList.forEach((partner) => {

    const checked =
      selectedPartners.includes(
        partner
      );

    const item =
      document.createElement(
        "label"
      );

    item.className =
      "partnerItem";

    item.innerHTML =
      '<input ' +
      'type="checkbox" ' +
      'value="' + partner + '" ' +
      (checked ? "checked" : "") +
      '>' +

      '<div class="partnerName">' +
      partner +
      '</div>';

    const input =
      item.querySelector(
        "input"
      );

    input.addEventListener(

      "change",

      () => {

        if (input.checked) {

          if (
            !selectedPartners.includes(
              partner
            )
          ) {

            selectedPartners.push(
              partner
            );

          }

        } else {

          selectedPartners =
            selectedPartners.filter(
              (p) =>
                p !== partner
            );

        }

        updateCounter();

        renderPartners(
          searchValue
            ? orderedList
            : partners
        );

      }

    );

    partnerGrid.appendChild(
      item
    );

  });

}

function updateCounter() {

  counter.innerHTML =
    selectedPartners.length +
    " parceiros selecionados";

}

search.addEventListener(

  "input",

  (e) => {

    const value =
      e.target.value
        .toLowerCase();

    const filtered =
      partners.filter(
        (partner) =>
          partner
            .toLowerCase()
            .includes(value)
      );

    renderPartners(filtered);

  }

);

function updateSummary() {

  document.querySelector(
    "#phonePreview"
  ).innerText =
    phoneInput.value || "-";

  const selectedAlert =
    document.querySelector(
      'input[name="alertType"]:checked'
    );

  document.querySelector(
    "#alertPreview"
  ).innerText =
    selectedAlert.value ===
    "daily"
      ? "resumo diário"
      : "parceiros seguidos";

  document.querySelector(
    "#partnersPreview"
  ).innerText =
    selectedPartners.length +
    " parceiros";

}

activateButton.addEventListener(

  "click",

  async () => {

    const phone =
      phoneInput.value
        .trim();

    if (!phone) {

      alert(
        "Digite seu telefone"
      );

      return;

    }

    updateSummary();

    confirmationBox.style.display =
      "block";

    confirmationBox.scrollIntoView({

      behavior: "smooth"

    });

    const selectedAlert =
      document.querySelector(
        'input[name="alertType"]:checked'
      );

    try {

      await fetch(

        "/register",

        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json"

          },

          body: JSON.stringify({

            phone,

            alertType:
              selectedAlert.value,

            partners:
              selectedPartners

          })

        }

      );

    } catch (error) {

      console.error(error);

    }

  }

);

document
  .querySelector(
    "#enableNotifications"
  )
  .addEventListener(

    "click",

    async () => {

      await OneSignal.Notifications.requestPermission();

      const permission =
        OneSignal.Notifications.permission;

      alert(
        "Permissão: " +
        permission
      );

      const id =
        OneSignal.User.PushSubscription.id;

      alert(
        "Subscription ID: " +
        (id || "não criado")
      );

    }

);

renderPartners(partners);

window.OneSignalDeferred =
  window.OneSignalDeferred || [];

OneSignalDeferred.push(

  async function(
    OneSignal
  ) {

    await OneSignal.init({

      appId:
        "f8f1c69b-8dfb-48ef-b3f9-1a99ca1922ec"

    });

  }

);

const notificationButton =
  document.querySelector(
    "#enableNotifications"
  );

window.OneSignalDeferred =
  window.OneSignalDeferred || [];

OneSignalDeferred.push(

  async function(
    OneSignal
  ) {

    await OneSignal.init({

      appId:
        "f8f1c69b-8dfb-48ef-b3f9-1a99ca1922ec"

    });

    notificationButton
      .addEventListener(

        "click",

        async () => {

          await OneSignal
            .Notifications
            .requestPermission();

        }

      );

  }

);

</script>

</body>

</html>

  `);

});

app.listen(PORT, () => {

  console.log(
    "Servidor rodando em http://localhost:3000"
  );

});

const cron = require("node-cron");
const { exec } = require("child_process");

cron.schedule(

  "0 * * * *",

  () => {

    console.log(
      "🔄 Atualizando promoções..."
    );

    exec(

      "node scrape-livelo.js",

      (error, stdout) => {

        if (error) {

          console.error(error);

          return;

        }

        console.log(stdout);

        exec(

          "node sync.js",

          (error, stdout) => {

            if (error) {

              console.error(error);

              return;

            }

            console.log(stdout);

          }

        );

      }

    );

  }

);