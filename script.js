const resources = [
  {
    id: 1,
    title: "Walking in the New Life",
    type: "video",
    minister: "Minister Grace Daniel",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80",
    description: "A practical sermon on renewing the mind and living by the Spirit daily.",
    link: "https://www.youtube.com/watch?v=example1",
    featured: true,
    date: "2026-02-10"
  },
  {
    id: 2,
    title: "New Life Worship Sessions",
    type: "audio",
    minister: "Minister David Stephen",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
    description: "Live worship audio session for prayer rooms, devotion, and congregation use.",
    link: "https://mixlr.com/example-worship",
    featured: true,
    date: "2026-01-25"
  },
  {
    id: 3,
    title: "Foundations of Discipleship Manual",
    type: "pdf",
    minister: "Minister John Paul",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
    description: "A PDF manual for discipleship classes, small groups, and ministry schools.",
    link: "https://selar.co/example-manual",
    featured: true,
    date: "2025-11-04"
  },
  {
    id: 4,
    title: "Kingdom Leadership Teachings",
    type: "video",
    minister: "Minister John Paul",
    image: "https://images.unsplash.com/photo-1516280030429-27679b3dc9cf?auto=format&fit=crop&w=900&q=80",
    description: "Leadership lessons for church workers, ministers, and mission team leaders.",
    link: "https://www.youtube.com/watch?v=example2",
    featured: false,
    date: "2026-03-05"
  },
  {
    id: 5,
    title: "Prayer for Revival Audio Series",
    type: "audio",
    minister: "Minister Grace Daniel",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
    description: "Guided prayer tracks to ignite personal and church-wide revival.",
    link: "https://mixlr.com/example-revival",
    featured: false,
    date: "2026-02-15"
  },
  {
    id: 6,
    title: "Faith and Power Magazine Vol. 1",
    type: "book",
    minister: "Minister David Stephen",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80",
    description: "Digital magazine featuring testimonies, teachings, and mission highlights.",
    link: "https://selar.co/example-magazine",
    featured: false,
    date: "2025-12-20"
  },
  {
    id: 7,
    title: "Evangelism Field Guide",
    type: "pdf",
    minister: "Minister Grace Daniel",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80",
    description: "Study guide for outreach teams, follow-up structures, and community impact.",
    link: "https://selar.co/example-guide",
    featured: false,
    date: "2026-01-12"
  },
  {
    id: 8,
    title: "Building a House of Prayer",
    type: "book",
    minister: "Minister John Paul",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
    description: "A leadership resource for developing sustainable prayer ministries.",
    link: "https://selar.co/example-book",
    featured: false,
    date: "2025-09-18"
  }
];

const ministers = [
  {
    id: 1,
    name: "Minister Grace Daniel",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    bio: "Passionate teacher focused on discipleship, prayer, and practical Christian living.",
    ministry: "New Life Fellowship International",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 2,
    name: "Minister John Paul",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    bio: "Leadership mentor equipping churches and ministry teams for kingdom impact.",
    ministry: "NLFI Leadership Network",
    socials: {
      youtube: "https://youtube.com",
      x: "https://x.com"
    }
  },
  {
    id: 3,
    name: "Minister David Stephen",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=900&q=80",
    bio: "Worship minister and speaker helping believers cultivate a lifestyle of praise.",
    ministry: "New Life Worship Collective",
    socials: {
      mixlr: "https://mixlr.com",
      facebook: "https://facebook.com"
    }
  }
];

const events = [
  {
    id: 1,
    title: "Faith and Power Conference 2026",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80",
    date: "2026-06-14",
    location: "Lagos, Nigeria",
    description: "A three-day conference featuring worship, leadership sessions, and revival meetings.",
    link: "https://example.com/event-conference"
  },
  {
    id: 2,
    title: "Prayer and Worship Night",
    image: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=900&q=80",
    date: "2026-04-24",
    location: "Accra, Ghana",
    description: "An evening of intercession and worship led by NLFI and partner worship teams.",
    link: "https://example.com/event-prayer-night"
  },
  {
    id: 3,
    title: "Evangelism Outreach Weekend",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
    date: "2026-05-09",
    location: "Nairobi, Kenya",
    description: "City-wide outreach with training sessions, field evangelism, and follow-up groups.",
    link: "https://example.com/event-outreach"
  },
  {
    id: 4,
    title: "Discipleship Leaders Intensive",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80",
    date: "2026-07-05",
    location: "Kampala, Uganda",
    description: "Training program for cell leaders, mentors, and pastoral care teams.",
    link: "https://example.com/event-intensive"
  }
];

const filterOptions = [
  { label: "All Resources", value: "all" },
  { label: "Videos", value: "video" },
  { label: "Audio Sermons", value: "audio" },
  { label: "PDF Library", value: "pdf" },
  { label: "Books & Magazines", value: "book" },
  { label: "Events & Announcements", value: "event" }
];

const socialPlatforms = [
  { name: "YouTube", url: "https://youtube.com", tag: "Watch" },
  { name: "Mixlr", url: "https://mixlr.com", tag: "Listen" },
  { name: "Selar", url: "https://selar.co", tag: "Read" },
  { name: "Instagram", url: "https://instagram.com", tag: "Follow" },
  { name: "Facebook", url: "https://facebook.com", tag: "Connect" },
  { name: "X (Twitter)", url: "https://x.com", tag: "Follow" }
];

const featuredGrid = document.getElementById("featured-grid");
const resourcesGrid = document.getElementById("resources-grid");
const ministersGrid = document.getElementById("ministers-grid");
const eventsGrid = document.getElementById("events-grid");
const filterContainer = document.getElementById("category-filters");
const socialLinksContainer = document.getElementById("social-links");

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

const actionLabelByType = {
  video: "Watch",
  audio: "Listen",
  pdf: "Read",
  book: "Download",
  event: "Learn More"
};

function formatType(type) {
  const map = {
    video: "Video",
    audio: "Audio Sermon",
    pdf: "PDF Manual",
    book: "Book / Magazine",
    event: "Event"
  };

  return map[type] || type;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function createResourceCard(resource) {
  return `
    <article class="card">
      <img class="card-image" src="${resource.image}" alt="${resource.title} cover image" loading="lazy" />
      <div class="card-body">
        <span class="pill">${formatType(resource.type)}</span>
        <h3>${resource.title}</h3>
        <p class="meta">${resource.minister}</p>
        <p>${resource.description}</p>
        <p class="meta">${formatDate(resource.date)}</p>
        <a class="btn" href="${resource.link}" target="_blank" rel="noopener noreferrer">${actionLabelByType[resource.type]}</a>
      </div>
    </article>
  `;
}

function renderFeaturedResources() {
  const featured = resources.filter((resource) => resource.featured);
  featuredGrid.innerHTML = featured.map(createResourceCard).join("");
}

function renderResources(filter = "all") {
  const filtered = filter === "all" ? resources : resources.filter((resource) => resource.type === filter);

  resourcesGrid.innerHTML = filtered.length
    ? filtered.map(createResourceCard).join("")
    : '<p class="meta">No resources found in this category yet.</p>';
}

function createMinisterCard(minister) {
  return `
    <article class="card">
      <img class="card-image" src="${minister.image}" alt="Portrait of ${minister.name}" loading="lazy" />
      <div class="card-body">
        <h3>${minister.name}</h3>
        <p class="meta">${minister.ministry}</p>
        <p>${minister.bio}</p>
        <a class="btn" href="#browse" data-minister="${minister.name}">View Resources</a>
      </div>
    </article>
  `;
}

function renderMinisters() {
  ministersGrid.innerHTML = ministers.map(createMinisterCard).join("");
}

function createEventCard(event) {
  return `
    <article class="card">
      <img class="card-image" src="${event.image}" alt="Event flyer for ${event.title}" loading="lazy" />
      <div class="card-body">
        <span class="pill">Event</span>
        <h3>${event.title}</h3>
        <p class="meta">${formatDate(event.date)} · ${event.location}</p>
        <p>${event.description}</p>
        <a class="btn" href="${event.link}" target="_blank" rel="noopener noreferrer">Learn More</a>
      </div>
    </article>
  `;
}

function renderEvents() {
  eventsGrid.innerHTML = events.map(createEventCard).join("");
}

function renderFilters() {
  filterContainer.innerHTML = filterOptions
    .map(
      (option, index) => `
      <button
        class="filter-btn ${index === 0 ? "active" : ""}"
        data-filter="${option.value}"
        role="tab"
        aria-selected="${index === 0 ? "true" : "false"}"
      >
        ${option.label}
      </button>
    `
    )
    .join("");
}

function renderSocialLinks() {
  socialLinksContainer.innerHTML = socialPlatforms
    .map(
      (platform) => `
      <a href="${platform.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${platform.name}">
        <span>${platform.name}</span>
        <strong>${platform.tag}</strong>
      </a>
    `
    )
    .join("");
}

function setupMenuToggle() {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("open");
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A" && primaryNav.classList.contains("open")) {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setupFilters() {
  filterContainer.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-filter]");
    if (!target) return;

    const filter = target.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((button) => {
      const isActive = button === target;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    if (filter === "event") {
      resourcesGrid.innerHTML = events.map(createEventCard).join("");
      return;
    }

    renderResources(filter);
  });
}

function setupMinisterResourceLinks() {
  ministersGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-minister]");
    if (!button) return;

    event.preventDefault();
    const ministerName = button.dataset.minister;

    document.querySelectorAll(".filter-btn").forEach((buttonElement) => {
      const isAll = buttonElement.dataset.filter === "all";
      buttonElement.classList.toggle("active", isAll);
      buttonElement.setAttribute("aria-selected", String(isAll));
    });

    const ministerResources = resources.filter((resource) => resource.minister === ministerName);
    resourcesGrid.innerHTML = ministerResources.map(createResourceCard).join("");
    document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
  });
}

function init() {
  renderFeaturedResources();
  renderResources();
  renderMinisters();
  renderEvents();
  renderFilters();
  renderSocialLinks();
  setupMenuToggle();
  setupFilters();
  setupMinisterResourceLinks();
  document.getElementById("year").textContent = new Date().getFullYear();
}

init();
