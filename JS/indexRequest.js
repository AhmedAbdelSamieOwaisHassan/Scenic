const body = document.querySelector("body");
const buttons = document.querySelectorAll(".menu_button");
const open = document.querySelector(".open_button");
let footer = document.querySelector(".footer");

// .Open And Closde Menu
function menuToggle() {
  if (!open) return;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const isActive = body.classList.toggle("menu_active");
      if (isActive) {
        open.setAttribute("aria-expanded", "true");
      } else {
        open.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function escapeToggle() {
  if (!open) return;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && body.classList.contains("menu_active")) {
      body.classList.remove("menu_active");
      open.setAttribute("aria-expanded", "false");
    }
  });
}

menuToggle();
escapeToggle();

// .....

const toggleBtn = document.getElementById("themeToggleBtn");

function updateThemeIcon(theme) {
  toggleBtn.textContent = theme === "dark" ? "🌙" : "☀️";
  toggleBtn.style.backgroundColor = theme === "dark" ? "blue" : "white";
}

const savedTheme = localStorage.getItem("theme") || "light";
document.body.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

toggleBtn.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  // const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  updateThemeIcon(newTheme);
});

// Recuest API

const API_KEY = "9n7US3cTHdI1h7YG1ZJ5ZmJLo9Bp8kXiP1Ql25yAaHLQqSx1N6nz2KH2";
let allPhotos = [];
let currentIndex = 0;

async function fetchImages() {
  try {
    const response = await fetch(
      "https://api.pexels.com/v1/search?query=beach&per_page=15",
      {
        headers: {
          Authorization: API_KEY,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    allPhotos = data.photos;

    showImage();
    setInterval(changeImage, 3000);
  } catch (error) {
    console.error("حصل خطأ:", error);
  }
}

function showImage() {
  const imgElement = document.querySelector("#myImage");
  const captionElement = document.querySelector("#Content");
  const photo = allPhotos[currentIndex];

  imgElement.src = photo.src.medium;
  imgElement.alt = photo.alt || "";
  captionElement.textContent = photo.alt;
}

function changeImage() {
  const imgElement = document.querySelector("#myImage");

  imgElement.classList.remove("animate__fadeIn");
  imgElement.classList.add("animate__fadeOut");

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % allPhotos.length;
    showImage();

    imgElement.classList.remove("animate__fadeOut");
    imgElement.classList.add("animate__fadeIn");
  }, 500);
}

fetchImages();
/* .....PageApis posts */

function getComments(UserId) {
  fetch("https://jsonplaceholder.typicode.com/posts?userId=" + UserId)
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        console.log("error");
      }
    })
    .then((data) => {
      document.querySelector(".cards").innerHTML = "";

      for (let post of data) {
        // console.log(post);
        let content = `
          <div class="card mb-3">
          
            <div class="card-body">
            
              <h5 class="card-title">${post.title}</h5>
              <hr/>
              <p class="card-text font-family: monospace;">${post.body}</p>
            </div>
          </div>
        `;
        document.querySelector(".cards").innerHTML += content;
      }
    });
}

function getUsers() {
  return new Promise((resolve, reject) => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          console.log("error");
        }
      })
      .then((users) => {
        document.getElementById("USERS").innerHTML = "";

        for (let user of users) {
          console.log(user.username);
          let contente = `
        <div> <div class="button-wrapper  d-flex g-1">
          <div class="UsersName d-flex justify-content-center">
                <button class="btn btn-primary" onclick="UserClick(${user.id}, this)">👨‍💻${user.name}⇋<span>${user.email}</span></button>

              </div>
           </div>
        </div>

        `;
          document.getElementById("USERS").innerHTML += contente;
        }
        resolve();
      });
  });
}

getUsers()
  .then(() => {
    getComments(1);
  })
  .catch((error) => {
    console.log(error);
  });

//علشان اجيب ال postsالخاصة بكل مستخدم
function UserClick(id, element) {
  getComments(id);
  let selectedElements = document.getElementsByClassName("selected");

  for (el of selectedElements) {
    el.classList.remove("selected");
  }
  element.classList.add("selected");
}
