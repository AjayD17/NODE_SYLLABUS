fetch("http://localhost:3003/get-user", {
  method: "GET"
})
  .then(res => res.json())
  .then(data => {
    console.log("Response from server:");
    console.log(data);
  })
  .catch(err => console.error(err));
