let price = 19.5;
let cid = [
  ["PENNY", 0.5],
  ["NICKEL", 0],
  ["DIME", 0],
  ["QUARTER", 0],
  ["ONE", 0],
  ["FIVE", 0],
  ["TEN", 0],
  ["TWENTY", 0],
  ["ONE HUNDRED", 0],
];

const cash = document.getElementById("cash");
const change = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");

let sampleCurrencyUnits = [
  ["PENNY", 0.01],
  ["NICKEL", 0.05],
  ["DIME", 0.1],
  ["QUARTER", 0.25],
  ["ONE", 1],
  ["FIVE", 5],
  ["TEN", 10],
  ["TWENTY", 20],
  ["ONE HUNDRED", 100],
];

purchaseBtn.addEventListener("click", () => {
  const cashValue = parseFloat(cash.value);
  const changeDue = cashValue - price;

  if (cashValue < price) {
    alert("Customer does not have enough money to purchase the item!");
    return;
  }

  if (cashValue === price) {
    change.innerText = "No change due - customer paid with exact cash!";
    return;
  }

  const changeResult = getChange(changeDue, cid);

  if (
    changeResult.status === "INSUFFICIENT_FUNDS" ||
    changeResult.status === "CLOSED"
  ) {
    change.innerText = `Status: ${changeResult.status} ${formatChange(
      changeResult.change
    )}`;
  } else {
    let changeText = `Status: OPEN ${formatChange(changeResult.change)}`;
    change.innerText = changeText.trim();
  }
});

const getChange = (changeDue, cid) => {
  let totalCid = parseFloat(
    cid.reduce((sum, [_, amount]) => sum + amount, 0).toFixed(2)
  );

  if (totalCid < changeDue) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  if (totalCid === changeDue) {
    const filteredCid = [...cid].filter(([, amount]) => amount > 0).reverse();

    return { status: "CLOSED", change: filteredCid };
  }

  let changeArray = [];
  let remainingChange = changeDue;

  for (let i = sampleCurrencyUnits.length - 1; i >= 0; i--) {
    let unit = sampleCurrencyUnits[i][0];
    let unitValue = sampleCurrencyUnits[i][1];
    let unitInDrawer = cid[i][1];

    if (unitValue <= remainingChange && unitInDrawer > 0) {
      let amountFromUnit = 0;

      while (remainingChange >= unitValue && unitInDrawer >= unitValue) {
        remainingChange = parseFloat((remainingChange - unitValue).toFixed(2));
        unitInDrawer = parseFloat((unitInDrawer - unitValue).toFixed(2));
        amountFromUnit = parseFloat((amountFromUnit + unitValue).toFixed(2));
      }

      if (amountFromUnit > 0) {
        changeArray.push([unit, amountFromUnit]);
      }
    }
  }

  if (remainingChange > 0) {
    return { status: "INSUFFICIENT_FUNDS", change: [] };
  }

  return { status: "OPEN", change: changeArray };
};

const formatChange = (changeArray) =>
  changeArray
    .map(([unit, amount]) => `${unit}: $${amount.toFixed(2)}`)
    .join(" ");
