const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".converter select");
const btn = document.querySelector(".btn");
const fromCurr = document.querySelector("select[name='from']");
const toCurr = document.querySelector("select[name='to']");
const msg = document.querySelector(".msg");

// 1. Populate Dropdowns and Handle Flags
for (let select of dropdowns) {
  for (let currCode in currencyCountries) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") newOption.selected = "selected";
    if (select.name === "to" && currCode === "PKR") newOption.selected = "selected";
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => updateFlag(evt.target));
}

function updateFlag(element) {
  let countryCode = currencyCountries[element.value];
  element.parentElement.querySelector("img").src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// 2. Core Exchange Logic
const updateExchangeRate = async () => {
  let amount = document.querySelector("input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  const URL = `${BASE_URL}/${from}.json`;

  msg.innerText = "Updating rates...";

  try {
    let response = await fetch(URL);
    if (!response.ok) throw new Error("Network issue");
    
    let data = await response.json();
    let rate = data[from][to];

    let finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${from.toUpperCase()} = ${finalAmount} ${to.toUpperCase()}`;
  } catch (error) {
    msg.innerText = "Error fetching rate.";
  }
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", updateExchangeRate);