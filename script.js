const resources = [
  {
    title: "A hybrid approach to Bangla handwritten OCR: combining YOLO and an advanced CNN",
    type: "Paper",
    year: "2025",
    authors: "Aye T. Maung, Sumaiya Salekin, Mohammad A. Haque",
    url: "https://link.springer.com/article/10.1007/s44163-025-00251-7",
    description:
      "Open-access Springer article proposing a Bangla handwritten OCR pipeline that combines YOLO-based character detection, EfficientNet-B4 recognition, and Word2Vec spelling correction.",
    tags: ["Bangla OCR", "YOLO", "EfficientNet", "handwriting recognition"],
  },
  {
    title: "A multifaceted evaluation of representation of graphemes for practically effective Bangla OCR",
    type: "Paper",
    year: "2023",
    authors:
      "K. Roy, M. S. Hossain, P. K. Saha, S. Rohan, I. M. Ashrafi, I. M. Rezwan, F. Rahman, B. M. M. Hossain, A. Kabir, N. Mohammed",
    url: "https://doi.org/10.1007/s10032-023-00446-7",
    description:
      "IJDAR paper evaluating grapheme representation strategies for practically effective Bangla OCR, cited for Bengali grapheme modeling and OCR dataset/representation choices.",
    tags: ["Bangla OCR", "graphemes", "IJDAR", "representation learning"],
  },
  {
    title: "Bangla-handwritten-datatset",
    type: "Dataset",
    year: "2026",
    authors: "Sijon Chisty Saon",
    url: "https://www.kaggle.com/datasets/saon110/bangla-handwritten-datatset?select=dataset",
    description:
      "Large Kaggle collection of Bangla handwritten word, character, compound-character, and numeral images. It combines BN-Htrd, Matrivasha, BanglaLekha-Isolated, and BanglaLekha-Isolated numerals into a 1.77 GB dataset with 548k image files and CSV labels mapping images to Bengali text. License: CC BY-NC-ND 4.0.",
    tags: ["548k images", "CSV labels", "Bangla", "handwriting", "CC BY-NC-ND 4.0"],
  },
  {
    title: "Bengali Handwritten Text with Bounding Boxes",
    type: "Dataset",
    year: "2026",
    authors: "riad kabir; derived from BanglaWriting by M. F. Mridha et al.",
    url: "https://www.kaggle.com/datasets/riadkabir/bengali-handwritten-text-with-bounding-boxes",
    description:
      "Bengali handwritten text detection dataset with 260 images and 21,234 precision bounding-box annotations in Labelme JSON format. Derived from BanglaWriting, it includes 5,470 unique labels, metadata.csv, paired images/annotations, and validation for image-JSON matching, UTF-8 Bengali labels, and in-bounds boxes. License: CC BY-NC 3.0 / Kaggle listing CC BY-NC-SA 3.0 IGO.",
    tags: ["21,234 boxes", "260 images", "Labelme JSON", "BanglaWriting", "text detection"],
  },
  {
    title: "Page-level Annotated Text Recognition Assemblage",
    type: "Dataset",
    year: "2025",
    authors: "Mahmudul Hasan",
    url: "https://www.kaggle.com/datasets/euler1729/csai-hcr",
    description:
      "PATRA is a page-level Bangla handwriting recognition dataset with 996 high-resolution scanned images from 27 source paragraphs. It is curated for Bengali script coverage across vowels, consonants, numerals, punctuation, and complex conjuncts, with image-text CSV mappings and text annotations for line segmentation, document layout analysis, and holistic OCR. License: CC BY-NC 4.0.",
    tags: ["PATRA", "996 images", "page-level OCR", "juktakkhor", "CC BY-NC 4.0"],
  },
  {
    title: "BanglaLekha",
    type: "Dataset",
    year: "2025",
    authors: "999rpm",
    url: "https://www.kaggle.com/datasets/ninerpm/banglalekha",
    description:
      "Kaggle BanglaLekha dataset of isolated handwritten Bangla characters: 84 classes covering 50 basic characters, 10 numerals, and 24 compound characters. It includes 166,105 cleaned character images after removing mistakes and scribbles, plus metadata such as label, district, institution, gender, age, date code, form serial, and filename for handwriting and demographic analysis. License: CC BY-SA 4.0.",
    tags: ["166,105 images", "84 classes", "isolated characters", "age/gender metadata", "CC BY-SA 4.0"],
  },
];

const typeColors = {
  Paper: "#28306f",
  Dataset: "#216b57",
  Tool: "#d96f1d",
  Reference: "#8b3f62",
};

const grid = document.querySelector("#resourceGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const themeToggle = document.querySelector("#themeToggle");
const filters = document.querySelectorAll(".filter");
let activeFilter = "all";

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "Light theme" : "Dark theme";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  localStorage.setItem("bhashaCreditsTheme", theme);
}

function resourceMatches(resource, query) {
  const haystack = [
    resource.title,
    resource.type,
    resource.year,
    resource.authors,
    resource.description,
    ...resource.tags,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

function renderResources() {
  const query = searchInput.value.trim();
  const visibleResources = resources.filter((resource) => {
    const filterMatch = activeFilter === "all" || resource.type === activeFilter;
    return filterMatch && resourceMatches(resource, query);
  });

  grid.innerHTML = visibleResources
    .map(
      (resource) => `
        <a class="resource-card" href="${resource.url}" target="_blank" rel="noreferrer" style="--accent: ${typeColors[resource.type] || "#d96f1d"}">
          <div class="card-top">
            <span class="type-pill">${resource.type}</span>
            <span class="year">${resource.year}</span>
          </div>
          <h3>${resource.title}</h3>
          <p>${resource.description}</p>
          <div class="meta">${resource.authors}</div>
          <div class="tags">
            ${resource.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </a>
      `,
    )
    .join("");

  emptyState.hidden = visibleResources.length > 0;
}

function updateStats() {
  document.querySelector("#resourceCount").textContent = resources.length;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderResources();
  });
});

searchInput.addEventListener("input", renderResources);
themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
});

setTheme(localStorage.getItem("bhashaCreditsTheme") || "light");
updateStats();
renderResources();
