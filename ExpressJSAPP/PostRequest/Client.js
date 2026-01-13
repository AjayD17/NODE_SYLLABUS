fetch("http://localhost:3003/create-user", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Ajay",
    age: 22
  })
})
  .then(res => res.json())
  .then(data => {
    console.log("Response from server:", data);
  })
  .catch(err => console.error(err));
