const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

function fetchUsers() {
  userContainer.innerHTML = "<p>Loading...</p>"; // show loading message

  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((users) => {
      displayUsers(users);
    })
    .catch((error) => {
      userContainer.innerHTML = `<p style="color: red;">Failed to load users: ${error.message}</p>`;
    });
}

function displayUsers(users) {
  userContainer.innerHTML = ""; // clear loading or previous data

  users.forEach((user) => {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    const address = `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`;

    userCard.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${address}</p>
    `;

    userContainer.appendChild(userCard);
  });
}

// Initial fetch
fetchUsers();

// Reload on button click
reloadBtn.addEventListener("click", fetchUsers);
