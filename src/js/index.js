const loadingContainer = document.querySelector(".loading-container");
const searchForm = document.querySelector(".search-form");
const tableContainer = document.querySelector(".table-container");
const searchInput = document.querySelector(".search");
const sortPriceBtn = document.querySelector(".sort-price");
const sortDateBtn = document.querySelector(".sort-date");

const app = axios.create({
  baseURL: "http://localhost:3000",
});

async function getTransactions() {
  const result = await app.get("/transactions");
  return result.data;
}

function displayTransactions(transactionsList) {
  let result = "";
  transactionsList.forEach((item) => {
    const typeClass = item.type === "افزایش اعتبار" ? "deposit" : "withdraw";
    result += `
      <tr>
      <td>${item.id}</td>
      <td class="${typeClass}" >${item.type}</td>
      <td>${item.price}</td>
      <td>${item.refId}</td>
      <td>${new Date(item.date).toLocaleDateString("fa-IR")}</td>
      </tr>
      `;
  });
  const transactionsDOM = document.getElementById("transactions-body");
  transactionsDOM.innerHTML = result;
}

async function showTransactionsList() {
  try {
    loadingContainer.style.display = "none";
    searchForm.style.display = "flex";
    tableContainer.style.display = "block";

    const transactions = await getTransactions();
    displayTransactions(transactions);
  } catch (error) {
    console.log(error.message);
    alert("خطا در دریافت اطلاعات");
  }
}

async function sortPrice() {
  sortPriceBtn.classList.toggle("rotate");
  const result = await app.get("/transactions?_sort=price&_order=desc");
  displayTransactions(result.data);
}
async function sortDate() {
  sortDateBtn.classList.toggle("rotate");
  const result = await app.get("/transactions?_sort=date&_order=asc");
  displayTransactions(result.data);
}

async function findTransactionNumber(e) {
  const query = e.target.value;
  const result = await app.get(`/transactions?refId_like=${query}`);
  displayTransactions(result.data);
}

loadingContainer.addEventListener("click", showTransactionsList);
sortPriceBtn.addEventListener("click", sortPrice);
sortDateBtn.addEventListener("click", sortDate);
searchInput.addEventListener("input", findTransactionNumber);
