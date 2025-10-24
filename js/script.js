let siteNameInput = document.getElementById("siteName");
let siteUrlInput = document.getElementById("siteUrl");
let submitBtn = document.getElementById("submitBtn");
let tableContent = document.getElementById("tableContent");
let errorBox = document.getElementById("errorBox");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

displayBookmarks();

submitBtn.onclick = function () {
  errorBox.style.display = "none"; // اخفي الرسالة أول ما المستخدم يضغط Add

  let siteName = siteNameInput.value.trim();
  let siteUrl = siteUrlInput.value.trim();

  // التحقق من صحة المدخلات
  if (!validateInputs(siteName, siteUrl)) {
    showError("Please enter a valid URL starting with https://");
    return;
  }

  // التحقق من الاسم المكرر
  if (bookmarks.some((b) => b.name.toLowerCase() === siteName.toLowerCase())) {
    showError("This site name already exists!");
    return;
  }

  // إضافة الموقع الجديد
  let bookmark = { name: siteName, url: siteUrl };
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  clearInputs();
  displayBookmarks();
};

function displayBookmarks() {
  let html = "";
  bookmarks.forEach((b, i) => {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.name}</td>
        <td><button class="visit-btn" onclick="visitSite('${b.url}')">Visit</button></td>
        <td><button class="delete-btn" onclick="deleteBookmark(${i})">Delete</button></td>
      </tr>
    `;
  });
  tableContent.innerHTML = html;
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function visitSite(url) {
  if (!url.startsWith("http")) {
    url = "https://" + url;
  }
  window.open(url, "_blank");
}

function validateInputs(name, url) {
  // Regex مرن أكتر لقبول روابط https و www وغيره
  let urlRegex = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})([\/\w .-]*)*\/?$/i;
  return name !== "" && urlRegex.test(url);
}

function showError(msg) {
  errorBox.style.display = "block";
  errorBox.querySelector("p").innerHTML =
    '<i class="fa-solid fa-circle-info"></i> ' + msg;
}

function clearInputs() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
}
