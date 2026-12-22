
let orders = [
  { id: 101, customer: "Arun", restaurant: "Spicy Kitchen", amount: 450, status: "Pending" },
  { id: 102, customer: "Priya", restaurant: "Pizza House", amount: 650, status: "Preparing" },
  { id: 103, customer: "Rahul", restaurant: "Burger Point", amount: 280, status: "Out for Delivery" },
  { id: 104, customer: "Divya", restaurant: "Food Corner", amount: 350, status: "Delivered" }
];

let nextId = 105;

function renderOrders() {
  const list = document.getElementById("orderList");
  const search = document.getElementById("searchOrder").value.toLowerCase();

  list.innerHTML = "";

  orders
    .filter(order =>
      String(order.id).includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.restaurant.toLowerCase().includes(search)
    )
    .forEach(order => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>#${order.id}</td>
        <td>${order.customer}</td>
        <td>${order.restaurant}</td>
        <td>₹${order.amount}</td>
        <td><span class="status">${order.status}</span></td>
        <td>
          <button onclick="updateStatus(${order.id})">
            Update
          </button>
        </td>
      `;

      list.appendChild(row);
    });

  document.getElementById("totalOrders").textContent = orders.length;

  const tracking = document.getElementById("trackingList");
  tracking.innerHTML = "";

  orders.forEach(order => {
    const item = document.createElement("div");
    item.className = "track-item";
    item.textContent =
      `Order #${order.id} — ${order.restaurant} — ${order.status}`;
    tracking.appendChild(item);
  });
}

function addOrder() {
  const customer = prompt("Enter customer name:");
  if (!customer || !customer.trim()) return;

  const restaurant = prompt("Enter restaurant name:");
  if (!restaurant || !restaurant.trim()) return;

  const amount = Number(prompt("Enter order amount in rupees:"));

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }

  orders.push({
    id: nextId++,
    customer: customer.trim(),
    restaurant: restaurant.trim(),
    amount: amount,
    status: "Pending"
  });

  renderOrders();
  alert("Order added successfully!");
}

function updateStatus(id) {
  const order = orders.find(item => item.id === id);
  if (!order) return;

  const statuses = [
    "Pending",
    "Preparing",
    "Out for Delivery",
    "Delivered",
    "Cancelled"
  ];

  const choice = prompt(
    "Choose status:\n1. Pending\n2. Preparing\n3. Out for Delivery\n4. Delivered\n5. Cancelled",
    "1"
  );

  const index = Number(choice) - 1;

  if (choice === null) return;

  if (index < 0 || index >= statuses.length ||
      !Number.isInteger(index)) {
    alert("Invalid choice. Please select 1 to 5.");
    return;
  }

  order.status = statuses[index];
  renderOrders();
}

function showPage(page) {
  document.getElementById("pageTitle").textContent = page;

  const title = document.getElementById("sectionTitle");
  title.textContent = page === "Dashboard"
    ? "Order Management"
    : page;

  if (page === "Orders" || page === "Dashboard") {
    document.querySelector(".actions").style.display = "flex";
    document.querySelector(".table-wrap").style.display = "block";
  } else {
    document.querySelector(".actions").style.display = "none";
    document.querySelector(".table-wrap").style.display = "none";
  }

  if (page === "Tracking") {
    document.getElementById("trackingList").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

renderOrders();
