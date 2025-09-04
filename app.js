const button = document.querySelector("button");
const input = document.querySelector("input");
const img = document.querySelector("img");
const mainContainer = document.querySelector("#main-container");
const profileName = document.querySelector(".name");
const userName = document.querySelector(".user-name");
const bio = document.querySelector(".bio");
const repo = document.querySelector(".repo");
const followers = document.querySelector(".follower");
const following = document.querySelector(".following");
const locate = document.querySelector(".location");
const company = document.querySelector(".company");
const a = document.querySelector("a");

let getData = async (username) => {
  const resopnse = await fetch(`https://api.github.com/users/${username}`);
  const data = await resopnse.json();
  img.setAttribute("src", `${data.avatar_url}`);
  profileName.textContent = `${data.name}`;
  userName.textContent = `${data.login}`;
  bio.textContent = `${data.bio}`;
  repo.textContent = `Public Repo: ${data.public_repos}`;
  followers.textContent = `Followers: ${data.followers}`;
  following.textContent = `Following: ${data.following}`;
  locate.textContent = `loaction: ${data.location}`;
  company.textContent = `Company: ${data.company}`;
  a.setAttribute("href", `${data.blog}`);
  a.textContent = `${data.blog}`;
  console.log(data);
};

button.addEventListener("click", function () {
  if (input.value == "") {
    alert("enter your user name");
    return;
  }
  getData(input.value);
  mainContainer.style.visibility = "visible";
});
