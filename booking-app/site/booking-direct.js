/* MantaAlam direct booking: sends the site's booking form (#bkForm) straight to the
   MantaAlam team app instead of WhatsApp. The team gets a push alert and confirms on WhatsApp.
   Load it after the booking form:  <script src="booking-direct.js" data-api="https://WORKER/api/book" defer></script>
   The guest books inside the form only; the old send-on-WhatsApp button stays hidden. */
(function () {
  "use strict";
  var me = document.currentScript;
  var API = (me && me.getAttribute("data-api")) || window.MA_BOOKING_API;
  var f = document.getElementById("bkForm"), done = document.getElementById("bkDone");
  if (!API || !f || !done) return;
  var oldBtn = done.querySelector(".bk-again");
  if (!oldBtn) return;

  var L = {
    en: { ph: "WhatsApp number", phh: "With country code, e.g. +44 7700 900123", rb: "Send booking request", rx: "If everything is right, send your request. We confirm availability and your pickup time on WhatsApp, usually within 2 hours.", sending: "Sending…", st: "Thank you, {name}! 🐢", sx: "We're truly happy you chose to spend a day with us. Your request has reached us, and we'll confirm your date and pickup time on WhatsApp, usually within 2 hours. There's nothing to pay now: you pay on the day of the trip. The Red Sea is waiting for you! 🌊", q: "Questions? Message us on WhatsApp", note: "Next you'll check your details and send your request. No payment, no obligation.", bad: "Please add your WhatsApp number with the country code, e.g. +44…", err: "Sorry, your request didn't go through. Please check your internet and tap the button again." },
    de: { ph: "WhatsApp-Nummer", phh: "Mit Ländervorwahl, z. B. +49 151 23456789", rb: "Buchungsanfrage senden", rx: "Wenn alles stimmt, sende deine Anfrage. Wir bestätigen freie Plätze und die Abholzeit per WhatsApp, meist innerhalb von 2 Stunden.", sending: "Wird gesendet…", st: "Danke, {name}! 🐢", sx: "Wir freuen uns riesig, dass du einen Tag mit uns verbringen möchtest. Deine Anfrage ist bei uns angekommen. Datum und Abholzeit bestätigen wir dir per WhatsApp, meist innerhalb von 2 Stunden. Jetzt musst du nichts bezahlen: Bezahlt wird am Ausflugstag. Das Rote Meer wartet schon auf dich! 🌊", q: "Fragen? Schreib uns auf WhatsApp", note: "Als Nächstes prüfst du deine Angaben und sendest die Anfrage. Ohne Zahlung, unverbindlich.", bad: "Bitte gib deine WhatsApp-Nummer mit Ländervorwahl an, z. B. +49…", err: "Leider hat das nicht geklappt. Bitte prüfe deine Internetverbindung und tippe noch einmal auf den Button." },
    pl: { ph: "Numer WhatsApp", phh: "Z numerem kierunkowym kraju, np. +48 600 123 456", rb: "Wyślij prośbę o rezerwację", rx: "Jeśli wszystko się zgadza, wyślij prośbę. Wolne miejsca i godzinę odbioru potwierdzimy na WhatsApp, zwykle w ciągu 2 godzin.", sending: "Wysyłanie…", st: "Dziękujemy, {name}! 🐢", sx: "Bardzo się cieszymy, że chcesz spędzić z nami dzień. Twoja prośba do nas dotarła. Datę i godzinę odbioru potwierdzimy na WhatsApp, zwykle w ciągu 2 godzin. Teraz nic nie płacisz: płatność w dniu wycieczki. Morze Czerwone już na Ciebie czeka! 🌊", q: "Pytania? Napisz do nas na WhatsApp", note: "Za chwilę sprawdzisz dane i wyślesz prośbę. Bez płatności i bez zobowiązań.", bad: "Podaj numer WhatsApp z numerem kierunkowym, np. +48…", err: "Niestety prośba nie została wysłana. Sprawdź internet i kliknij przycisk jeszcze raz." },
    it: { ph: "Numero WhatsApp", phh: "Con prefisso internazionale, es. +39 333 1234567", rb: "Invia richiesta di prenotazione", rx: "Se è tutto giusto, invia la richiesta. Ti confermiamo posti e orario del pick-up su WhatsApp, di solito entro 2 ore.", sending: "Invio…", st: "Grazie, {name}! 🐢", sx: "Siamo davvero felici che tu abbia scelto di passare una giornata con noi. La tua richiesta è arrivata: ti confermiamo data e orario del pick-up su WhatsApp, di solito entro 2 ore. Ora non devi pagare nulla: si paga il giorno dell'escursione. Il Mar Rosso ti aspetta! 🌊", q: "Domande? Scrivici su WhatsApp", note: "Ora controlli i dati e invii la richiesta. Nessun pagamento, nessun impegno.", bad: "Inserisci il numero WhatsApp con il prefisso, es. +39…", err: "Purtroppo la richiesta non è partita. Controlla la connessione e tocca di nuovo il pulsante." },
    cs: { ph: "Číslo na WhatsApp", phh: "S předvolbou země, např. +420 601 234 567", rb: "Odeslat žádost o rezervaci", rx: "Pokud vše sedí, odešlete žádost. Volná místa a čas vyzvednutí potvrdíme na WhatsAppu, obvykle do 2 hodin.", sending: "Odesílám…", st: "Děkujeme, {name}! 🐢", sx: "Moc nás těší, že s námi chcete strávit den. Vaše žádost k nám dorazila. Datum a čas vyzvednutí vám potvrdíme na WhatsAppu, obvykle do 2 hodin. Teď nic neplatíte: platí se v den výletu. Rudé moře už na vás čeká! 🌊", q: "Dotazy? Napište nám na WhatsApp", note: "Teď si zkontrolujete údaje a odešlete žádost. Bez platby a bez závazku.", bad: "Zadejte číslo na WhatsApp s předvolbou, např. +420…", err: "Bohužel se žádost neodeslala. Zkontrolujte připojení k internetu a klepněte na tlačítko znovu." },
    fr: { ph: "Numéro WhatsApp", phh: "Avec l'indicatif du pays, ex. +33 6 12 34 56 78", rb: "Envoyer la demande de réservation", rx: "Si tout est correct, envoyez votre demande. Nous confirmons les places et l'heure de prise en charge sur WhatsApp, en général sous 2 heures.", sending: "Envoi…", st: "Merci, {name} ! 🐢", sx: "Nous sommes vraiment heureux que vous ayez choisi de passer une journée avec nous. Votre demande nous est bien parvenue : nous vous confirmons la date et l'heure de prise en charge sur WhatsApp, en général sous 2 heures. Rien à payer maintenant : vous réglez le jour de l'excursion. La mer Rouge vous attend ! 🌊", q: "Des questions ? Écrivez-nous sur WhatsApp", note: "Ensuite, vous vérifiez vos informations et envoyez votre demande. Sans paiement, sans engagement.", bad: "Indiquez votre numéro WhatsApp avec l'indicatif, ex. +33…", err: "Désolé, la demande n'est pas partie. Vérifiez votre connexion et appuyez à nouveau sur le bouton." },
    nl: { ph: "WhatsApp-nummer", phh: "Met landcode, bijv. +31 6 12345678", rb: "Boekingsaanvraag versturen", rx: "Klopt alles? Verstuur je aanvraag. We bevestigen plaatsen en ophaaltijd via WhatsApp, meestal binnen 2 uur.", sending: "Versturen…", st: "Dank je wel, {name}! 🐢", sx: "We zijn echt blij dat je een dag met ons wilt doorbrengen. Je aanvraag is binnen: we bevestigen de datum en ophaaltijd via WhatsApp, meestal binnen 2 uur. Je hoeft nu niets te betalen: je betaalt op de dag zelf. De Rode Zee wacht op je! 🌊", q: "Vragen? Stuur ons een WhatsApp", note: "Hierna controleer je je gegevens en verstuur je de aanvraag. Geen betaling, geen verplichting.", bad: "Vul je WhatsApp-nummer in met landcode, bijv. +31…", err: "Sorry, je aanvraag is niet verstuurd. Controleer je internet en tik nog een keer op de knop." },
    ru: { ph: "Номер WhatsApp", phh: "С кодом страны, например +7 912 345-67-89", rb: "Отправить заявку на бронирование", rx: "Если всё верно, отправьте заявку. Наличие мест и время трансфера подтвердим в WhatsApp, обычно в течение 2 часов.", sending: "Отправляем…", st: "Спасибо, {name}! 🐢", sx: "Мы искренне рады, что вы решили провести с нами день. Ваша заявка уже у нас. Дату и время трансфера подтвердим в WhatsApp, обычно в течение 2 часов. Сейчас ничего платить не нужно: оплата в день экскурсии. Красное море уже ждёт вас! 🌊", q: "Вопросы? Напишите нам в WhatsApp", note: "Дальше вы проверите данные и отправите заявку. Без оплаты и обязательств.", bad: "Укажите номер WhatsApp с кодом страны, например +7…", err: "К сожалению, заявка не отправилась. Проверьте интернет и нажмите кнопку ещё раз." },
    uk: { ph: "Номер WhatsApp", phh: "З кодом країни, наприклад +380 67 123 4567", rb: "Надіслати заявку на бронювання", rx: "Якщо все правильно, надішліть заявку. Наявність місць і час трансферу підтвердимо у WhatsApp, зазвичай протягом 2 годин.", sending: "Надсилаємо…", st: "Дякуємо, {name}! 🐢", sx: "Ми щиро раді, що ви вирішили провести з нами день. Ваша заявка вже в нас. Дату й час трансферу підтвердимо у WhatsApp, зазвичай протягом 2 годин. Зараз нічого платити не потрібно: оплата в день екскурсії. Червоне море вже чекає на вас! 🌊", q: "Питання? Напишіть нам у WhatsApp", note: "Далі ви перевірите дані й надішлете заявку. Без оплати й зобов'язань.", bad: "Вкажіть номер WhatsApp з кодом країни, наприклад +380…", err: "На жаль, заявка не надіслалася. Перевірте інтернет і натисніть кнопку ще раз." },
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  var T = L[lang] || L.en;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  // The site's CSS gives .btn a display value, which beats the hidden attribute, so hide with a style too
  function hide(el, h) { if (!el) return; el.hidden = h; if (h) el.style.setProperty("display", "none", "important"); else el.style.removeProperty("display"); }

  // 1) WhatsApp number field (needed to confirm the booking) + a hidden trap field for bots
  var nameF = $("#bkName");
  var phoneL = document.createElement("label");
  phoneL.className = "bk-f bk-wide";
  phoneL.innerHTML = '<span></span><input id="bkPhone" type="tel" required autocomplete="tel" inputmode="tel" maxlength="25" dir="ltr">';
  phoneL.firstChild.textContent = T.ph;
  var phone = phoneL.lastChild;
  phone.placeholder = T.phh;
  phone.pattern = "\\s*(\\+|00)[0-9][0-9 ()\\-]{6,22}\\s*";
  phone.title = T.bad;
  phone.addEventListener("input", function () { phone.setCustomValidity(""); });
  phone.addEventListener("invalid", function () { phone.setCustomValidity(T.bad); });
  var nameLabel = nameF && nameF.closest("label");
  if (nameLabel) nameLabel.parentNode.insertBefore(phoneL, nameLabel.nextSibling);
  else $(".bk-grid", f).appendChild(phoneL);
  var trap = document.createElement("input");
  trap.type = "text"; trap.name = "website"; trap.tabIndex = -1; trap.autocomplete = "off";
  trap.setAttribute("aria-hidden", "true");
  trap.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0";
  f.appendChild(trap);
  var note = $(".bk-note", f);
  if (note) note.textContent = T.note;

  // 2) Our own send button replaces the WhatsApp one (kept hidden as the fallback)
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-book bk-again";
  btn.innerHTML = "<span></span>";
  btn.firstChild.textContent = T.rb;
  oldBtn.parentNode.insertBefore(btn, oldBtn);
  hide(oldBtn, true);
  oldBtn.classList.remove("bk-again");
  // The form books inside the page only: no WhatsApp step and no WhatsApp link in the form area
  var alt = document.querySelector(".bk-alt");
  hide(alt, true);
  var errP = document.createElement("p");
  errP.className = "bk-ref"; errP.hidden = true;
  errP.style.cssText = "color:#B3261E;font-weight:600";
  errP.setAttribute("role", "alert");
  btn.parentNode.insertBefore(errP, btn);

  // Add the phone to the summary and set our wording each time the summary opens
  var phoneRow = document.createElement("div");
  phoneRow.innerHTML = "<dt>WhatsApp</dt><dd dir=\"ltr\"></dd>";
  var sum = $(".bk-sum", done), nameRow = sum && $('[data-k="name"]', sum);
  if (nameRow) nameRow.parentNode.parentNode.insertBefore(phoneRow, nameRow.parentNode.nextSibling);
  f.addEventListener("submit", function () {
    setTimeout(function () {
      if (done.hidden) return;
      $("dd", phoneRow).textContent = phone.value.trim();
      $(".bk-x", done).textContent = T.rx;
      hide(btn, false); btn.disabled = false; btn.firstChild.textContent = T.rb;
      errP.hidden = true;
      hide($(".bk-edit", done), false);
    }, 0);
  });

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function payload() {
    var sel = $("#bkTrip"), o = sel.options[sel.selectedIndex];
    var swF = $("#bkSwimF");
    var gt = $(".bk-gt b", done);
    var refEl = $('[data-k="ref"]', done);
    return {
      trip_id: o.getAttribute("data-id") || "other",
      trip: o.text,
      date: val("bkDate"), name: val("bkName"), phone: val("bkPhone"), hotel: val("bkHotel"), room: val("bkRoom"),
      adults: val("bkAd"), kids: val("bkKid") || "0", infants: val("bkInf") || "0",
      swim: swF && !swF.hidden ? val("bkSwim") : "",
      note: val("bkNote"), total: gt ? gt.textContent : "", ref: refEl ? refEl.textContent : "",
      lang: lang, page: location.pathname, website: trap.value,
    };
  }
  var busy = false;
  btn.addEventListener("click", function () {
    if (busy) return;
    busy = true; btn.disabled = true; btn.firstChild.textContent = T.sending;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload()), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error(d.error || r.status); return d; }); })
      .then(function () {
        var first = val("bkName").split(/\s+/)[0] || "";
        $(".bk-t", done).textContent = first ? T.st.replace("{name}", first) : T.st.replace(/,? ?\{name\} ?/, "");
        $(".bk-x", done).textContent = T.sx;
        errP.hidden = true;
        hide(btn, true);
        hide($(".bk-edit", done), true);
        try { done.scrollIntoView({ block: "start" }); } catch (e) {}
      })
      .catch(function () {
        // Could not reach the booking app: say so and let the guest try again (no WhatsApp step)
        errP.textContent = T.err; errP.hidden = false;
        btn.firstChild.textContent = T.rb;
      })
      .then(function () { clearTimeout(timer); busy = false; btn.disabled = false; });
  });
})();
