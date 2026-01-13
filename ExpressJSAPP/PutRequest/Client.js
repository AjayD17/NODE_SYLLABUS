fetch("http://localhost:3003/update-user", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Ajay Kumar",
    age: 23
  })
})
  .then(res => res.json())
  .then(data => {
    console.log("Response from server:");
    console.log(data);
  })
  .catch(err => console.error(err));
