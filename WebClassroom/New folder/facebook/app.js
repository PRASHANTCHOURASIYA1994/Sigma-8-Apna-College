const seedPosts = [
  {
    id: 1,
    author: "Alice Johnson",
    initials: "A",
    time: "2h",
    audience: "Friends",
    content:
      "Just shipped a new side project built entirely inside Sigma Social. Loving this flow.",
    imageClass: "gradient-1",
    likes: 32,
    comments: 12,
    shares: 3,
  },
  {
    id: 2,
    author: "Brian Lee",
    initials: "B",
    time: "4h",
    audience: "Public",
    content:
      "Anyone else using Cursor + AI agents for full-stack apps? Game changer.",
    imageClass: "gradient-2",
    likes: 54,
    comments: 9,
    shares: 7,
  },
  {
    id: 3,
    author: "Chloe Martinez",
    initials: "C",
    time: "1d",
    audience: "Friends",
    content:
      "Daily reminder: ship small, ship often. Every tiny improvement compounds.",
    imageClass: null,
    likes: 101,
    comments: 29,
    shares: 18,
  },
];

const contacts = [
  { id: 1, name: "Alice Johnson", initials: "A", status: "online" },
  { id: 2, name: "Brian Lee", initials: "B", status: "online" },
  { id: 3, name: "Chloe Martinez", initials: "C", status: "away" },
  { id: 4, name: "David Kim", initials: "D", status: "online" },
  { id: 5, name: "Elena Novak", initials: "E", status: "offline" },
  { id: 6, name: "Farah Singh", initials: "F", status: "online" },
];

function createPostElement(post) {
  const el = document.createElement("article");
  el.className = "post-card";

  el.innerHTML = `
    <header class="post-header">
      <div class="post-header-main">
        <div class="avatar avatar-md">${post.initials}</div>
        <div>
          <div class="post-author">${post.author}</div>
          <div class="post-meta">${post.time} · ${post.audience}</div>
        </div>
      </div>
      <button class="topbar-icon-button">•••</button>
    </header>
    <div class="post-content">${post.content}</div>
    ${
      post.imageClass
        ? `<div class="post-image ${post.imageClass}"></div>`
        : ""
    }
    <footer class="post-footer">
      <button class="post-action">
        <span>👍</span>
        <span>Like · ${post.likes}</span>
      </button>
      <button class="post-action">
        <span>💬</span>
        <span>Comment · ${post.comments}</span>
      </button>
      <button class="post-action">
        <span>↻</span>
        <span>Share · ${post.shares}</span>
      </button>
    </footer>
  `;

  return el;
}

function renderFeed(posts, targetId = "feed-list") {
  const feedList = document.getElementById("feed-list");
  const target = targetId === "feed-list" ? feedList : document.getElementById(targetId);

  if (!target) return;

  target.innerHTML = "";

  if (!posts.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML =
      "Your feed is quiet. <strong>Follow friends</strong> or <strong>post something</strong> to get started.";
    target.appendChild(empty);
    return;
  }

  posts.forEach((post) => {
    target.appendChild(createPostElement(post));
  });
}

function renderContacts(list) {
  const container = document.getElementById("contacts-list");
  container.innerHTML = "";

  list.forEach((contact) => {
    const row = document.createElement("button");
    row.className = `contact-row status-${contact.status}`;
    row.innerHTML = `
      <div class="contact-main">
        <div class="avatar avatar-sm">${contact.initials}</div>
        <span class="contact-name">${contact.name}</span>
      </div>
      <span class="contact-status-dot"></span>
    `;
    container.appendChild(row);
  });
}

function setupComposer(allPosts) {
  const input = document.getElementById("composer-input");
  const button = document.getElementById("post-button");

  if (!input || !button) return;

  function handlePost() {
    const text = (input.value || "").trim();
    if (!text) return;

    const newPost = {
      id: Date.now(),
      author: "Prash",
      initials: "P",
      time: "Just now",
      audience: "Friends",
      content: text,
      imageClass: null,
      likes: 0,
      comments: 0,
      shares: 0,
    };

    allPosts.unshift(newPost);
    renderFeed(allPosts);
    input.value = "";
  }

  button.addEventListener("click", handlePost);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handlePost();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const posts = [...seedPosts];
  renderContacts(contacts);

  if (document.getElementById("feed-list")) {
    renderFeed(posts, "feed-list");
    setupComposer(posts);
  }

  if (document.getElementById("profile-posts-container")) {
    renderFeed(posts, "profile-posts-container");

    const avatarEl = document.getElementById("profile-avatar");
    const coverEl = document.getElementById("profile-cover");
    const avatarInput = document.getElementById("avatar-upload");
    const coverInput = document.getElementById("cover-upload");

    if (avatarEl && avatarInput) {
      avatarInput.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          avatarEl.style.backgroundImage = `url("${reader.result}")`;
          avatarEl.style.backgroundSize = "cover";
          avatarEl.style.backgroundPosition = "center";
          avatarEl.textContent = "";
        };
        reader.readAsDataURL(file);
      });
    }

    if (coverEl && coverInput) {
      coverInput.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          coverEl.style.backgroundImage = `url("${reader.result}")`;
          coverEl.style.backgroundSize = "cover";
          coverEl.style.backgroundPosition = "center";
        };
        reader.readAsDataURL(file);
      });
    }
  }
});

