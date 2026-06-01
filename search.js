
const searchRoutes = {
  "news": "#news",
  "hosted cities": "#citiess",
  "cities": "#citiess"
};

const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchOpen = document.getElementById("searchOpen");
const searchSubmit = document.getElementById("searchSubmit");
const clearBtn = document.getElementById("clearBtn");
const searchMessage = document.getElementById("searchMessage");

function openSearch() {
  searchBox.classList.add("active");
  searchInput.focus();
  searchMessage.style.opacity = "0";
}

function closeSearch() {
  searchBox.classList.remove("active");
  searchInput.value = "";
  searchMessage.style.opacity = "0";
}

function searchPage() {
  const input = searchInput.value.toLowerCase().trim();

  if (searchRoutes[input]) {
    searchMessage.style.opacity = "0";
    window.location.href = searchRoutes[input];
    closeSearch();
  } else if (input !== "") {
    searchMessage.textContent = "No results found";
    searchMessage.style.opacity = "1";
  }
}

// فتح البحث
searchOpen.addEventListener("click", function () {
  openSearch();
});

// تنفيذ البحث
searchSubmit.addEventListener("click", function () {
  searchPage();
});

// إغلاق البحث
clearBtn.addEventListener("click", function () {
  closeSearch();
});

// البحث عند الضغط Enter
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    searchPage();
  }
});

// إخفاء الرسالة عند الكتابة
searchInput.addEventListener("input", function () {
  searchMessage.style.opacity = "0";
});

// إغلاق البحث عند الضغط خارج الصندوق
document.addEventListener("click", function (event) {
  if (!searchBox.contains(event.target)) {
    closeSearch();
  }
});