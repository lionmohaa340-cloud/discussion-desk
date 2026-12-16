// EDIT THESE SETTINGS before publishing.
const FACEBOOK_PAGE_URL = "https://www.facebook.com/"; // Replace with your DISCUSSION DESK Facebook Page link.
const CONTACT_EMAIL = "YOUR_EMAIL@example.com";      // Replace with your public contact email.

document.getElementById("facebookLink").href = FACEBOOK_PAGE_URL;
document.getElementById("facebookCta").href = FACEBOOK_PAGE_URL;
document.querySelector(".email-link").href = "mailto:" + CONTACT_EMAIL;
document.querySelector(".email-link").textContent = "Contact the editor";

const today = new Date();
document.getElementById("today").textContent = today.toLocaleDateString("en-KE",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
document.getElementById("year").textContent = today.getFullYear();

// Replace these sample cards with verified stories before publishing.
// Each item needs: category, title, summary and date.
const stories = [
  {category:"Politics", title:"Your next governance headline goes here", summary:"Add a short, factual summary of a verified development. Include the source and publication date in the full article.", date:"Add publication date"},
  {category:"Economy", title:"Your next economy headline goes here", summary:"Explain how the issue affects households, businesses or the cost of living. Verify figures before posting.", date:"Add publication date"},
  {category:"Education", title:"Your next education headline goes here", summary:"Add a verified update about schools, universities, training or employment opportunities.", date:"Add publication date"},
  {category:"Health", title:"Your next health headline goes here", summary:"Share reliable public-health information and identify the source of any statistics or advice.", date:"Add publication date"},
  {category:"International", title:"Your next international headline goes here", summary:"Summarise a significant global development and explain its wider relevance.", date:"Add publication date"}
];

let activeFilter = "All";
const grid = document.getElementById("storyGrid");
const search = document.getElementById("searchInput");

function renderStories(){
  const term = search.value.trim().toLowerCase();
  const visible = stories.filter(s => (activeFilter === "All" || s.category === activeFilter) &&
    (s.title + " " + s.summary + " " + s.category).toLowerCase().includes(term));
  grid.innerHTML = visible.length ? visible.map(s => `
    <article class="story">
      <span class="story-category">${s.category}</span>
      <h3>${escapeHTML(s.title)}</h3>
      <p>${escapeHTML(s.summary)}</p>
      <div class="story-foot">${escapeHTML(s.date)} &nbsp; • &nbsp; DISCUSSION DESK</div>
    </article>`).join("") : '<p>No matching stories. Try another search or topic.</p>';
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("button[data-filter]");
  if(!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  renderStories();
});
search.addEventListener("input", renderStories);
document.querySelectorAll("[data-topic]").forEach(link => link.addEventListener("click", () => {
  activeFilter = link.dataset.topic;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
  renderStories();
}));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
renderStories();
