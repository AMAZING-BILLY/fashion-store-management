const API_URL = "YOUR_SUPABASE_FUNCTION_URL";
const TOKEN = localStorage.getItem("token");

async function createSale() {

  const productName = document.getElementById("productName").value;
  const quantity = document.getElementById("quantity").value;

  const response = await fetch(`${API_URL}/create-sale`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${TOKEN}`
    },
    body: JSON.stringify({
      productName,
      quantity
    })
  });

  const data = await response.json();

  alert(data.message);
}