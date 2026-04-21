const API = "https://jsonplaceholder.typicode.com/users/1";

async function getUser() {
  console.log("Loading...");

  const response = await fetch(API);
  const user = await response.json();

  console.log("Done!");
  console.log(user.name);
  console.log(user.email);
  console.log(user.address.city);
}

getUser();