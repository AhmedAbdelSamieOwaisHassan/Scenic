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

// window.addEventListener("scroll", () => {
//   if (!footer) return;

//   if (window.scrollY >= footer.offsetTop + 100) {
//     console.log("footer reached");
//   }
// });

//. Animations

const textElement = document.querySelector(".text");
const imageElement = document.querySelector(".main-image");
let split, animation;

const data = {
  chars: {
    text: "Every scene here tells a story of serenity, colors, and the vast sky.",
    image: "images/pexels-belle-co-99483-402028.jpg",
  },
  words: {
    text: "Beautiful Phrases inspire us every day",
    // image: "images/pexels-quang.jpg",
    image: "images/pexels-danieljschwarz-34335195.jpg",
  },
  lines: {
    text: "Every Journey begins wiht a signle step.",
    image: "images/micah-fluhart-PGQDWUf_IiY-unsplash.jpg",
  },
};

function ubdateContent(item) {
  if (animation) animation.kill();
  if (split) split.revert();

  textElement.textContent = item.text;
  imageElement.src = item.image;

  split = SplitText.create(".text", {
    type: "chars,words,lines",
  });

  gsap.from(imageElement, {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
  });
}

document.querySelector("#chars").onclick = () => {
  ubdateContent(data.chars);
  animation = gsap.from(split.chars, {
    x: 100,
    opacity: 0,
    stagger: 0.05,
  });
};

document.querySelector("#words").onclick = () => {
  ubdateContent(data.words);
  animation = gsap.from(split.words, {
    x: -80,
    opacity: 0,
    stagger: 0.1,
  });
};
document.querySelector("#lines").onclick = () => {
  ubdateContent(data.lines);
  animation = gsap.from(split.lines, {
    x: -90,
    opacity: 0,
    stagger: 0.2,
  });
};

// gsap.registerPlugin(SplitText);

//. Dark-Mode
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

// var swiper = new Swiper(".mySwiper", {
//   spaceBetween: 30,
//   effect: "fade",
//   navigation: {
//     nextEl: ".swiper-button-next",
//     prevEl: ".swiper-button-prev",
//   },
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//   },
// });

const images = [
  "/images/david-deleon-CBh0Mn6o-2o-unsplash.jpg",
  "/images/pexels-danieljschwarz-34335195.jpg",
  "/images/pexels-quang.jpg",
  "/images/robert-thiemann-I9ZjXEvp_J0-unsplash.jpg",
  "/images/antoine-beauvillain-M-obGtfDlUU-unsplash.jpg",
  "/images/kilarov-_ucRxWBL6Wc-unsplash.jpg",
];

let currentIndex = 0;
let imagesInterval = null;
function ChangeImages() {
  const imgElement = document.querySelector("#myImage");
  if (imgElement) {
    imgElement.src = images[currentIndex];
    currentIndex = (currentIndex + 1) % images.length;
  }
}

function showAlert() {
  const alertElement = document.querySelector("#myAlert");

  if (alertElement) {
    alertElement.classList.add("show");
    alertElement.style.display = "block";

    alertElement.classList.remove("animate__fadeOutUp");
    alertElement.classList.add("animate__fadeInDown");
  }

  if (!imagesInterval) {
    imagesInterval = setInterval(ChangeImages, 2000);
  }
}

function closeAlert() {
  const alertElement = document.querySelector("#myAlert");

  if (alertElement) {
    alertElement.classList.remove("animate__fadeInDown");
    alertElement.classList.add("animate__fadeOutUp");

    setTimeout(() => {
      alertElement.classList.remove("show");
      alertElement.style.display = "none";
    }, 5000);
  }
  if (imageElement) {
    clearInterval(imagesInterval);
    imagesInterval = null;
  }
}
// Promise.....
new Promise((resolve, reject) => {
  setTimeout(() => {
    document.getElementById("Promise").style.color = "#fcfcff";
    resolve();
  }, 3000);
})
  .then(() => {
    setTimeout(() => {
      return new Promise((resolve) => {
        document.getElementById("Promise2").style.color = "#ffffff";
        resolve();
      });
    }, 4000);
  })
  .catch((error) => {
    console.log("error : " + error);
  });
// Search Images..
const searchForm = document.getElementById("imageSearchForm");
const searchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");
const searchStatus = document.getElementById("searchStatus");

const suggestions = [
  "sunrise",
  "mountain",
  "beach",
  "forest",
  "city",
  "waterfall",
  "desert",
  "flowers",
];

let searchTimer;

function renderSearchStatus(message, isError = false) {
  if (!searchStatus) return;
  searchStatus.textContent = message;
  searchStatus.style.color = isError ? "#b02a37" : "#0f5132";
}

function renderSearchSuggestions(list = suggestions) {
  if (!searchSuggestions) return;
  searchSuggestions.innerHTML = `
    <div class="related-searches">
      <span>Related searches:</span>
      ${list
        .map(
          (term) =>
            `<button type="button" class="btn btn-sm btn-outline-primary m-1" onclick="searchFromSuggestion('${term}')">${term}</button>`,
        )
        .join("")}
    </div>
  `;
}

function searchFromSuggestion(query) {
  if (!searchInput) return;
  searchInput.value = query;
  getImagesUsingAxios(query);
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const query = searchInput.value.trim();
      if (query) {
        getImagesUsingAxios(query);
      }
    }, 500);
  });
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput ? searchInput.value.trim() : "";
    if (!query) {
      renderSearchStatus("اكتب كلمة بحث أولاً.", true);
      return;
    }
    getImagesUsingAxios(query);
  });
}

async function getImagesUsingAxios(query = "nature") {
  const container = document.querySelector("#fullpage");

  if (!container) {
    console.error("العنصر #fullpage مش موجود في الصفحة!");
    return;
  }

  renderSearchStatus(`جاري البحث عن: ${query} ...`);
  renderSearchSuggestions();
  container.innerHTML = `<p class="text-center"><img src="https://img.icons8.com/?size=100&id=XWlMY3Vh47if&format=png&color=000000" ></p>`;

  try {
    const response = await axios.get("https://api.pexels.com/v1/search", {
      headers: {
        Authorization:
          "9n7US3cTHdI1h7YG1ZJ5ZmJLo9Bp8kXiP1Ql25yAaHLQqSx1N6nz2KH2",
      },
      params: {
        query,
        per_page: 20,
      },
    });

    const photos = response.data.photos || [];
    if (photos.length === 0) {
      renderSearchStatus(
        `لا توجد نتائج للبحث "${query}". جرب كلمات أخرى.`,
        true,
      );
      container.innerHTML = `
        <p class="text-center">لا توجد صور لهذا البحث ❌</p>
      `;
      return;
    }

    let html = "";
    for (const photo of photos) {
      html += `
      <div class="search-result-card mb-3">
        <a class="article_link" href="/bolg/index.html">
          <article class="article">
            <figure class="figure">
              <img
                src="${photo.src.landscape || photo.src.large2x}"
                alt="${photo.alt || "Photo from Pexels"}"
              />
            </figure>
            <h3 class="tertiary_heading">${photo.alt || "صورة من Pexels"}</h3>
          </article>
        </a>
        <div class="row justify-content-center p-2">
          <button
            class="btn btn-primary col-4"
            type="button"
            onclick="showAlert('${photo.id}')"
          >
            View image
          </button>
        </div>
      </div>
      `;
    }

    container.innerHTML = html;
    renderSearchStatus(`تم العثور على ${photos.length} صورة للبحث "${query}".`);
  } catch (error) {
    console.error(error);
    renderSearchStatus("حدث خطأ أثناء جلب الصور. حاول مرة أخرى.", true);
    container.innerHTML = `
      <p class="text-center">فشل تحميل الصور، تأكد من اتصال الإنترنت أو جرب بحثًا آخر.</p>
    `;
  }
}

renderSearchSuggestions();
getImagesUsingAxios();
