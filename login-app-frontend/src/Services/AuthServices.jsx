const BASE_URL = "http://localhost:8080/api/auth";

// REGISTER API
export const registerUser = async (data) => {
  const response = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response;
};

// LOGIN API
export const loginUser = async (data) => {
const response = await fetch("http://localhost:8080/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
});

const text = await response.text();

if (response.ok) {
  alert(text); // Login success message
} else {
  alert("Login failed");
}
}