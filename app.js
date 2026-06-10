const page = document.body.dataset.page || "relay";
const modalLayer = document.querySelector("#modalLayer");
const successLayer = document.querySelector("#successLayer");
const toast = document.querySelector("#toast");
const feedList = document.querySelector("#feedList");
const featuredStrip = document.querySelector("#featuredStrip");
const tabs = document.querySelectorAll("[data-filter]");
const playButtons = document.querySelectorAll("[data-play]");
const ROUTE_VERSION = "20260610-lottery-v2";

function withRouteVersion(url) {
  return `${url}${url.includes("?") ? "&" : "?"}t=${ROUTE_VERSION}`;
}

const featured = [
  {
    title: "童心向阳",
    likes: 128,
    type: "draw",
    image: "./assets/ugc-flower-drawing.png",
    creator: "画画的小明",
    content: "用小红花画出阳光，也把祝福送给远方的小朋友。"
  },
  {
    title: "梦想起航",
    likes: 96,
    type: "draw",
    image: "./assets/ugc-dream-drawing.png",
    creator: "梦想小队",
    content: "一只龙风筝飞过山坡，代表每个愿望都能被温柔托起。"
  },
  {
    title: "爱心传递",
    likes: 152,
    type: "money",
    image: "./assets/feed-donation.png",
    creator: "爱心达人",
    content: "乐善好施，爱心传递。每一份善款都是孩子成长路上的光。"
  },
  {
    title: "微笑的力量",
    likes: 113,
    type: "smile",
    image: "./assets/feed-smile.png",
    creator: "微笑女孩",
    content: "把今天最灿烂的笑容接上，让更多人相信温暖会抵达。"
  }
];

const projectConfigs = {
  flower: {
    id: "flower",
    shortName: "小红花",
    name: "小红花成长基金",
    label: "小红花公益项目",
    description: "为困境儿童募集学习包、营养餐和成长陪伴服务。",
    intro: "陪伴困境儿童完成一学期的学习与生活补给。",
    image: "./assets/project-flower.png",
    stats: { relays: "832", people: "2,526", meters: "1,208,660" },
    defaultStarter: "阳光小宇",
    defaultRelayName: "小红花爱心龙小队",
    defaultSlogan: "每个人做一点点，世界就会改变很多",
    theme: "#ffb84d",
    teams: [
      ["dragon", "爱心长龙队", "阳光小宇", "宇", 2526, 8888888, "每个人做一点点，世界就会改变很多", "刚刚发起"],
      ["hope", "希望之光", "画画的小明", "明", 1860, 6666666, "把一朵小红花，接到每一个孩子手里", "12 分钟前"],
      ["warm", "温暖传递者", "微笑女孩", "笑", 1328, 5555555, "用笑容、歌声和善款，一起把冬天变暖", "28 分钟前"],
      ["music", "童声小分队", "音乐小天使", "音", 968, 2880660, "唱出一段阳光，接住一个愿望", "1 小时前"]
    ]
  },
  mountain: {
    id: "mountain",
    shortName: "山野",
    name: "山里娃温暖包",
    label: "山区儿童关爱项目",
    description: "为山区孩子送去冬衣、书包和一份被看见的安心。",
    intro: "一只温暖包，陪山里的孩子走过更踏实的冬天。",
    image: "./assets/project-mountain.png",
    stats: { relays: "519", people: "1,920", meters: "862,400" },
    defaultStarter: "暖阳小队",
    defaultRelayName: "山野暖阳龙小队",
    defaultSlogan: "把温暖装进行囊，陪孩子走过山路",
    theme: "#6fcf74",
    teams: [
      ["mountain-1", "山路暖阳队", "暖阳小队", "暖", 1920, 4860000, "一份温暖包，一段安心上学路", "刚刚发起"],
      ["mountain-2", "云上书包队", "山间小鹿", "书", 1436, 3620000, "把新书包接到山里的课堂", "18 分钟前"],
      ["mountain-3", "冬衣守护队", "棉花糖", "棉", 1108, 2980000, "让每个冬天都多一点暖意", "41 分钟前"],
      ["mountain-4", "课桌星火队", "星火老师", "星", 720, 1560000, "一盏灯，一个书桌前的梦想", "2 小时前"]
    ]
  },
  music: {
    id: "music",
    shortName: "童声",
    name: "乡村音乐教室",
    label: "乡村美育公益项目",
    description: "用乐器和课程点亮孩子们的表达力。",
    intro: "让歌声、节拍和笑容，在乡村课堂里被听见。",
    image: "./assets/project-music.png",
    stats: { relays: "366", people: "1,284", meters: "615,880" },
    defaultStarter: "童声小队",
    defaultRelayName: "童声梦想龙小队",
    defaultSlogan: "唱出一段阳光，接住一个愿望",
    theme: "#7ec9f2",
    teams: [
      ["music-1", "童声梦想队", "音乐小天使", "音", 1284, 3210000, "把一间音乐教室接到孩子身边", "刚刚发起"],
      ["music-2", "节拍星球队", "鼓点少年", "鼓", 960, 2460000, "每一次节拍，都在靠近更大的舞台", "22 分钟前"],
      ["music-3", "山谷合唱队", "小小指挥家", "唱", 706, 1880000, "让山谷里的声音被更多人听见", "55 分钟前"],
      ["music-4", "乐器启航队", "琴弦姐姐", "琴", 512, 1030000, "把第一把乐器送进课堂", "3 小时前"]
    ]
  }
};

function getProjectConfig(id = currentParams().get("project")) {
  return projectConfigs[id] || projectConfigs.flower;
}

const teamState = {
  sort: "time",
  keyword: "",
  teams: [
    {
      id: "dragon",
      name: "爱心长龙队",
      starter: "阳光小宇",
      avatar: "宇",
      people: 2526,
      meters: 8888888,
      slogan: "每个人做一点点，世界就会改变很多",
      time: "刚刚发起"
    },
    {
      id: "hope",
      name: "希望之光",
      starter: "画画的小明",
      avatar: "明",
      people: 1860,
      meters: 6666666,
      slogan: "把一朵小红花，接到每一个孩子手里",
      time: "12 分钟前"
    },
    {
      id: "warm",
      name: "温暖传递者",
      starter: "微笑女孩",
      avatar: "笑",
      people: 1328,
      meters: 5555555,
      slogan: "用笑容、歌声和善款，一起把冬天变暖",
      time: "28 分钟前"
    },
    {
      id: "music",
      name: "童声小分队",
      starter: "音乐小天使",
      avatar: "音",
      people: 968,
      meters: 2880660,
      slogan: "唱出一段阳光，接住一个愿望",
      time: "1 小时前"
    }
  ]
};

const relayState = {
  filter: "all",
  used: { draw: false, voice: false, smile: false },
  extraChance: false,
  feed: [
    {
      id: 1,
      type: "money",
      name: "阳光小宇",
      avatar: "宇",
      time: "刚刚",
      label: "捐善款 19.9元",
      message: "一起加油，让爱延续~",
      likes: 42,
      value: 199
    },
    {
      id: 2,
      type: "draw",
      name: "画画的小明",
      avatar: "明",
      time: "3 分钟前",
      label: "捐绘画",
      message: "把小红花送给每一个勇敢的小朋友。",
      likes: 36,
      value: 80
    },
    {
      id: 3,
      type: "voice",
      name: "音乐小天使",
      avatar: "音",
      time: "5 分钟前",
      label: "捐歌声",
      message: "阳光总在风雨后，希望一直在前面。",
      likes: 28,
      value: 70
    },
    {
      id: 4,
      type: "smile",
      name: "微笑女孩",
      avatar: "笑",
      time: "7 分钟前",
      label: "捐微笑",
      message: "把今天最甜的笑容接上。",
      likes: 31,
      value: 60
    },
    {
      id: 5,
      type: "money",
      name: "爱心达人",
      avatar: "爱",
      time: "10 分钟前",
      label: "捐善款 9.9元",
      message: "小小心意，大大温暖！",
      likes: 25,
      value: 99
    }
  ]
};

const progressState = {
  current: 680,
  targets: [1000, 3000, 10000, 100000],
  tierIndex: 0
};

function currentParams() {
  return new URLSearchParams(window.location.search);
}

function fallbackBackUrl() {
  const params = currentParams();
  const from = params.get("from");
  const project = params.get("project") || "flower";

  if (page === "project") return "./index.html";
  if (page === "create" && from === "home") return "./index.html";
  if (page === "create") return withRouteVersion(`./project.html?project=${project}&from=home`);
  if (page === "relay" && from === "project") return withRouteVersion(`./project.html?project=${project}&from=home`);
  if (page === "relay" && from === "create") return withRouteVersion(`./create.html?project=${project}&from=project`);
  return "./index.html";
}

function setupBackButtons() {
  document.querySelectorAll("[data-back-button]").forEach((button) => {
    button.href = fallbackBackUrl();
    button.addEventListener("click", (event) => {
      event.preventDefault();
      if (window.history.length > 1 && document.referrer) {
        window.history.back();
        return;
      }
      window.location.href = fallbackBackUrl();
    });
  });
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function initCountdown() {
  const countdown = document.querySelector("[data-countdown]");
  if (!countdown) return;

  const deadline = new Date("2026-06-14T00:00:00+08:00").getTime();
  const render = () => {
    const remaining = Math.max(0, deadline - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    countdown.textContent = remaining > 0
      ? `${days}天${hours}小时${minutes}分${secs}秒`
      : "已截止";

    if (remaining <= 0) clearInterval(initCountdown.timer);
  };

  render();
  clearInterval(initCountdown.timer);
  initCountdown.timer = setInterval(render, 1000);
}

function currentProgressTarget() {
  return progressState.targets[progressState.tierIndex] || progressState.targets[progressState.targets.length - 1];
}

function renderProgress() {
  const target = currentProgressTarget();
  const percent = Math.min(100, Math.round((progressState.current / target) * 100));
  const distance = Math.max(0, target - progressState.current);
  const fill = document.querySelector("[data-progress-fill]");
  const marker = document.querySelector(".milestone-marker");
  const percentText = document.querySelector("[data-progress-percent]");
  const targetCopy = document.querySelector("[data-progress-target-copy]");
  const chest = document.querySelector("[data-open-chest]");

  if (fill) fill.style.width = `${percent}%`;
  if (marker) marker.style.left = `${percent}%`;
  if (percentText) percentText.textContent = `${percent}%`;
  if (targetCopy) {
    targetCopy.innerHTML = distance === 0
      ? `奖池已解锁 <b data-progress-distance>0 米</b>`
      : `距离下一奖池还差 <b data-progress-distance>${formatMeters(distance)} 米</b>`;
  }

  if (chest) {
    const unlocked = percent >= 100;
    chest.classList.toggle("is-unlocked", unlocked);
    chest.classList.toggle("is-locked", !unlocked);
    chest.setAttribute("aria-disabled", String(!unlocked));
  }
}

function addProgressMeters(meters) {
  progressState.current += Number(meters || 0);
  renderProgress();
}

function advanceProgressTier() {
  if (progressState.tierIndex < progressState.targets.length - 1) {
    progressState.tierIndex += 1;
  }

  renderProgress();
  showToast(`下一奖池目标：${formatMeters(currentProgressTarget())} 米`);
}

function renderFeatured() {
  if (!featuredStrip) return;
  featuredStrip.innerHTML = featured.map((item, index) => `
    <button class="ugc-mini" type="button" data-featured-index="${index}">
      <img class="thumb" src="${item.image}" alt="${item.title}" />
      <h3>${item.title}</h3>
      <span class="likes">♥ ${item.likes}</span>
    </button>
  `).join("");
}

function formatMeters(value) {
  return value.toLocaleString("zh-CN");
}

function normalizeTeams(project) {
  return project.teams.map(([id, name, starter, avatar, people, meters, slogan, time]) => ({
    id,
    name,
    starter,
    avatar,
    people,
    meters,
    slogan,
    time
  }));
}

function findTeam(teamId, project = getProjectConfig()) {
  if (!teamId) return null;
  const localTeam = normalizeTeams(project).find((team) => team.id === teamId);
  if (localTeam) return localTeam;

  for (const candidate of Object.values(projectConfigs)) {
    const team = normalizeTeams(candidate).find((item) => item.id === teamId);
    if (team) return team;
  }

  return teamState.teams.find((team) => team.id === teamId) || null;
}

function initProjectPage() {
  const list = document.querySelector("#teamList");
  if (!list) return;
  const project = getProjectConfig();
  const teams = normalizeTeams(project);

  document.querySelector(".project-banner img").src = project.image;
  document.querySelector(".project-banner img").alt = `${project.name}项目视觉`;
  document.querySelector(".project-banner .overline").textContent = project.label;
  document.querySelector(".project-banner h1").textContent = project.name;
  document.querySelector(".project-banner p:last-child").textContent = project.description;
  document.querySelector(".floating-create").href = withRouteVersion(`./create.html?project=${project.id}&from=project`);

  const overviewValues = document.querySelectorAll(".project-overview b");
  overviewValues[0].textContent = project.stats.relays;
  overviewValues[1].textContent = project.stats.people;
  overviewValues[2].textContent = project.stats.meters;

  const renderTeams = () => {
    const keyword = teamState.keyword.trim().toLowerCase();
    const sorted = [...teams]
      .filter((team) => {
        const text = `${team.name}${team.starter}${team.slogan}`.toLowerCase();
        return !keyword || text.includes(keyword);
      })
      .sort((a, b) => teamState.sort === "hot" ? b.people - a.people : b.id.localeCompare(a.id));

    list.innerHTML = sorted.map((team) => `
      <a class="team-card" href="${withRouteVersion(`./relay.html?team=${team.id}&from=project&project=${project.id}`)}">
        <div class="person">
          <span class="avatar">${team.avatar}</span>
          <div>
            <strong>${team.name}</strong>
            <small>${team.starter} · ${team.time}</small>
          </div>
        </div>
        <p>${team.slogan}</p>
        <div class="team-metrics">
          <span>和 <b>${team.people}</b> 位小伙伴一起接龙</span>
          <span><b>${formatMeters(team.meters)}</b> 米</span>
        </div>
      </a>
    `).join("");
  };

  document.querySelector("[data-team-search]")?.addEventListener("input", (event) => {
    teamState.keyword = event.target.value;
    renderTeams();
  });

  document.querySelectorAll("[data-team-sort]").forEach((button) => {
    button.addEventListener("click", () => {
      teamState.sort = button.dataset.teamSort;
      document.querySelectorAll("[data-team-sort]").forEach((item) => item.classList.toggle("active", item === button));
      renderTeams();
    });
  });

  renderTeams();
}

function initCreatePage() {
  const form = document.querySelector("#createForm");
  if (!form) return;

  let project = getProjectConfig();
  const preview = document.querySelector("[data-theme-preview]");
  const nameInput = form.querySelector("[name='relayName']");
  const starterInput = form.querySelector("[name='starter']");
  const sloganInput = form.querySelector("[name='slogan']");
  const projectSearch = form.querySelector("[data-project-search]");
  const projectValue = form.querySelector("[data-project-value]");
  const projectToggle = form.querySelector("[data-project-toggle]");
  const projectOptions = form.querySelector("[data-project-options]");
  const projectCombobox = form.querySelector("[data-project-combobox]");
  let selectedTheme = project.theme;

  const projectList = Object.values(projectConfigs);
  const findExactProjectByText = (text) => {
    const keyword = text.trim().toLowerCase();
    if (!keyword) return null;
    return projectList.find((item) => {
      const names = [item.name, item.shortName, item.label].map((value) => value.toLowerCase());
      return names.includes(keyword);
    });
  };

  const findProjectByText = (text) => {
    const keyword = text.trim().toLowerCase();
    if (!keyword) return null;
    return projectList.find((item) => {
      const haystack = `${item.name}${item.shortName}${item.label}${item.description}`.toLowerCase();
      return haystack.includes(keyword);
    });
  };

  const syncThemeButtons = () => {
    document.querySelectorAll("[data-theme]").forEach((button) => {
      button.classList.toggle("active", button.dataset.theme === selectedTheme);
    });
  };

  const applyProject = (nextProject, overwriteDefaults = true) => {
    project = nextProject;
    selectedTheme = project.theme;
    document.querySelector(".top-nav [data-back-button]").href = fallbackBackUrl();
    preview.querySelector("img").src = project.image;
    preview.querySelector("img").alt = `${project.name}接龙封面预览`;
    preview.querySelector(".overline").textContent = project.name;
    preview.style.setProperty("--theme-color", selectedTheme);
    if (projectValue) projectValue.value = project.id;
    if (projectSearch) projectSearch.value = project.name;

    if (overwriteDefaults) {
      nameInput.value = project.defaultRelayName;
      starterInput.value = project.defaultStarter;
      sloganInput.value = project.defaultSlogan;
    }

    syncThemeButtons();
    syncPreview();
  };

  const closeProjectOptions = () => {
    if (!projectOptions) return;
    projectOptions.hidden = true;
    projectCombobox?.classList.remove("is-open");
    projectSearch?.setAttribute("aria-expanded", "false");
  };

  const openProjectOptions = () => {
    if (!projectOptions) return;
    renderProjectOptions(projectSearch?.value || "");
    projectOptions.hidden = false;
    projectCombobox?.classList.add("is-open");
    projectSearch?.setAttribute("aria-expanded", "true");
  };

  const renderProjectOptions = (keyword = "") => {
    if (!projectOptions) return;
    const normalized = keyword.trim().toLowerCase();
    const matched = projectList.filter((item) => {
      const haystack = `${item.name}${item.shortName}${item.label}${item.description}`.toLowerCase();
      return !normalized || haystack.includes(normalized);
    });

    projectOptions.innerHTML = (matched.length ? matched : projectList).map((item) => `
      <button class="${item.id === project.id ? "active" : ""}" type="button" data-project-option="${item.id}">
        <strong>${item.name}</strong>
        <small>${item.description}</small>
      </button>
    `).join("");
  };

  const syncPreview = () => {
    preview.querySelector("h1").textContent = nameInput.value.trim() || project.defaultRelayName;
    preview.querySelector("p:last-child").textContent = sloganInput.value.trim() || project.defaultSlogan;
  };

  nameInput.addEventListener("input", syncPreview);
  sloganInput.addEventListener("input", syncPreview);

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTheme = button.dataset.theme;
      preview.style.setProperty("--theme-color", selectedTheme);
      syncThemeButtons();
    });
  });

  projectSearch?.addEventListener("input", () => {
    const matched = findExactProjectByText(projectSearch.value);
    if (matched) applyProject(matched);
    renderProjectOptions(projectSearch.value);
    openProjectOptions();
  });

  projectSearch?.addEventListener("change", () => {
    const matched = findProjectByText(projectSearch.value);
    if (!matched) {
      projectSearch.value = project.name;
      showToast("请从已有公益项目中选择");
      return;
    }
    applyProject(matched);
    closeProjectOptions();
  });

  projectSearch?.addEventListener("focus", () => {
    renderProjectOptions(projectSearch.value);
  });

  projectToggle?.addEventListener("click", () => {
    if (projectOptions?.hidden) {
      openProjectOptions();
      projectSearch?.focus();
      return;
    }
    closeProjectOptions();
  });

  projectOptions?.addEventListener("click", (event) => {
    const option = event.target.closest("[data-project-option]");
    if (!option) return;
    applyProject(getProjectConfig(option.dataset.projectOption));
    closeProjectOptions();
  });

  document.addEventListener("click", (event) => {
    if (!projectCombobox?.contains(event.target)) closeProjectOptions();
  });

  applyProject(project);
  renderProjectOptions();

  document.querySelector("[data-cover-upload]")?.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const image = preview.querySelector("img");
    image.src = URL.createObjectURL(file);
    showToast("封面已更新");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const checked = form.querySelectorAll('input[name="plays"]:checked');
    if (!checked.length) {
      showToast("至少选择 1 种接龙玩法");
      return;
    }

    const data = new FormData(form);
    localStorage.setItem("relayDraft", JSON.stringify({
      name: data.get("relayName"),
      starter: data.get("starter"),
      slogan: data.get("slogan"),
      target: data.get("target"),
      unit: data.get("unit"),
      theme: selectedTheme,
      project: project.id,
      projectName: project.name,
      projectImage: project.image,
      plays: [...checked].map((item) => item.value)
    }));
    window.location.href = withRouteVersion(`./relay.html?created=1&from=create&project=${project.id}`);
  });
}

function feedVisual(item) {
  if (item.type === "money") {
    return `
      <div class="feed-visual donation-visual">
        <div class="pennant">
          <span>爱心锦旗</span>
          <strong>乐善好施　爱心传递</strong>
          <p>感谢捐款献爱心，本次接龙 +${item.value} 米</p>
        </div>
      </div>
    `;
  }

  if (item.type === "draw") {
    const image = item.id % 2 === 0 ? "./assets/ugc-flower-drawing.png" : "./assets/ugc-dream-drawing.png";
    return `<img class="feed-visual painting-visual" src="${image}" alt="绘画作品" />`;
  }

  if (item.type === "voice") {
    return `
      <div class="feed-visual voice-visual">
        <img src="./assets/feed-voice.png" alt="歌声接龙封面" />
        <div class="audio-row">
          <span class="play-dot">▶</span>
          <span class="audio-line"></span>
          <small>00:28</small>
        </div>
      </div>
    `;
  }

  return `<img class="feed-visual smile-visual" src="./assets/feed-smile.png" alt="微笑照片" />`;
}

function renderFeed(highlightId) {
  if (!feedList) return;
  const items = relayState.filter === "all"
    ? relayState.feed
    : relayState.feed.filter((item) => item.type === relayState.filter);

  feedList.innerHTML = items.map((item) => `
    <article class="feed-item ${highlightId === item.id ? "highlight" : ""}" data-id="${item.id}">
      <div class="person-row">
        <div class="person">
          <span class="avatar">${item.avatar}</span>
          <div>
            <strong>${item.name}</strong>
            <small>${item.time}</small>
          </div>
        </div>
      </div>
      <span class="type-tag">${item.label}</span>
      ${feedVisual(item)}
      <p class="feed-message">${item.message}</p>
      <div class="feed-actions">
        <button class="like-button" type="button" data-like="${item.id}">♥ ${item.likes}</button>
        <button class="small-action" type="button" data-same="${item.type}">捐同款</button>
      </div>
    </article>
  `).join("");
}

function syncUsedButtons() {
  playButtons.forEach((button) => {
    const type = button.dataset.play;
    button.classList.toggle("used", Boolean(relayState.used[type]));
  });
}

function closeModal() {
  if (!modalLayer) return;
  modalLayer.hidden = true;
  modalLayer.innerHTML = "";
}

function modalTemplate(title, subtitle, content, confirmText = "捐赠") {
  if (!modalLayer) return;
  modalLayer.innerHTML = `
    <section class="modal-card" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="modal-head">
        <button class="close-modal" type="button" data-close-modal>×</button>
        <h3>${title}</h3>
        <p>${subtitle}</p>
      </div>
      ${content}
      <div class="modal-actions">
        <button class="ghost-button" type="button" data-close-modal>取消</button>
        <button class="primary-action" type="button" data-confirm>${confirmText}</button>
      </div>
    </section>
  `;
  modalLayer.hidden = false;
}

function openFeaturedDetail(index) {
  if (!modalLayer) return;
  const item = featured[index];
  if (!item) return;
  const playLabel = {
    money: "捐善款",
    draw: "捐绘画",
    voice: "捐歌声",
    smile: "捐微笑"
  }[item.type];

  modalLayer.innerHTML = `
    <section class="modal-card featured-modal" role="dialog" aria-modal="true" aria-label="${item.title}">
      <div class="modal-head">
        <button class="close-modal" type="button" data-close-modal>×</button>
        <h3>${item.title}</h3>
        <p>${playLabel}</p>
      </div>
      <img class="featured-large-image" src="${item.image}" alt="${item.title}" />
      <p class="featured-creator-line">创作人：${item.creator}</p>
      <p class="featured-content">${item.content}</p>
      <div class="modal-actions">
        <button class="ghost-button like-featured-button" type="button" data-like-featured="${index}">♥ 点赞 ${item.likes}</button>
        <button class="primary-action" type="button" data-featured-same="${item.type}">捐同款</button>
      </div>
    </section>
  `;
  modalLayer.hidden = false;
}

function openRules() {
  modalTemplate("活动规则", "每一次参与，都会让爱心长龙继续向前", `
    <ol class="rule-list">
      <li>捐善款按金额换算长度，每 1 元等于 10 米。</li>
      <li>绘画、歌声、微笑每日各限参与 1 次。</li>
      <li>邀请新好友参与，可额外获得 1 次趣味玩法机会。</li>
      <li>全服长度达到里程碑后，可解锁奖池抽奖。</li>
    </ol>
  `, "知道了");

  modalLayer.querySelector("[data-confirm]").addEventListener("click", closeModal);
}

function openMoneyModal() {
  modalTemplate("捐善款", "每一份善款，都是爱的延长线", `
    <div class="amount-grid">
      <button class="amount-option" type="button" data-amount="9.9">捐 9.9 元</button>
      <button class="amount-option selected" type="button" data-amount="19.9">捐 19.9 元</button>
      <button class="amount-option" type="button" data-amount="99">捐 99 元</button>
    </div>
    <label class="field-row">
      <span>自定义金额</span>
      <input type="number" min="0" step="0.1" placeholder="请输入金额" data-custom-amount />
      <span>元</span>
    </label>
    <div class="estimate" data-estimate>预计接龙 199 米</div>
  `, "捐款");

  let amount = 19.9;
  const estimate = modalLayer.querySelector("[data-estimate]");
  const custom = modalLayer.querySelector("[data-custom-amount]");

  modalLayer.querySelectorAll("[data-amount]").forEach((button) => {
    button.addEventListener("click", () => {
      amount = Number(button.dataset.amount);
      custom.value = "";
      modalLayer.querySelectorAll("[data-amount]").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      estimate.textContent = `预计接龙 ${Math.round(amount * 10)} 米`;
    });
  });

  custom.addEventListener("input", () => {
    amount = Number(custom.value || 0);
    modalLayer.querySelectorAll("[data-amount]").forEach((item) => item.classList.remove("selected"));
    estimate.textContent = amount > 0 ? `预计接龙 ${Math.round(amount * 10)} 米` : "预计接龙 0 米";
  });

  modalLayer.querySelector("[data-confirm]").addEventListener("click", () => {
    if (amount <= 0) {
      showToast("请输入有效金额");
      return;
    }
    addContribution("money", {
      label: `捐善款 ${amount.toFixed(amount % 1 ? 1 : 0)}元`,
      value: Math.round(amount * 10),
      message: "一起加油，让爱延续~"
    });
  });
}

function openDrawModal() {
  modalTemplate("捐绘画", "画出心中的美好，传递温暖力量", `
    <div class="draw-tools">
      <span>创作主题：小红花</span>
      <button class="color-dot active" style="background:#ef4037" type="button" data-color="#ef4037" aria-label="红色"></button>
      <button class="color-dot" style="background:#f28a2e" type="button" data-color="#f28a2e" aria-label="橙色"></button>
      <button class="color-dot" style="background:#ffd84b" type="button" data-color="#ffd84b" aria-label="黄色"></button>
      <button class="color-dot" style="background:#45b95b" type="button" data-color="#45b95b" aria-label="绿色"></button>
      <button class="color-dot" style="background:#447de8" type="button" data-color="#447de8" aria-label="蓝色"></button>
      <button class="color-dot" style="background:#303030" type="button" data-color="#303030" aria-label="黑色"></button>
    </div>
    <canvas class="paint-board" width="600" height="600" aria-label="涂鸦画板"></canvas>
  `);

  const canvas = modalLayer.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  let color = "#ef4037";
  let drawing = false;
  let hasDrawn = false;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const point = (event) => {
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches ? event.touches[0] : event;
    return {
      x: ((touch.clientX - rect.left) / rect.width) * canvas.width,
      y: ((touch.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const start = (event) => {
    event.preventDefault();
    drawing = true;
    hasDrawn = true;
    const p = point(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const move = (event) => {
    if (!drawing) return;
    event.preventDefault();
    const p = point(event);
    ctx.strokeStyle = color;
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const end = () => {
    drawing = false;
  };

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: false });
  canvas.addEventListener("touchmove", move, { passive: false });
  canvas.addEventListener("touchend", end);

  modalLayer.querySelectorAll("[data-color]").forEach((button) => {
    button.addEventListener("click", () => {
      color = button.dataset.color;
      modalLayer.querySelectorAll("[data-color]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  modalLayer.querySelector("[data-confirm]").addEventListener("click", () => {
    if (!hasDrawn) drawStarterFlower(ctx);
    addContribution("draw", {
      label: "捐绘画",
      value: 80,
      message: "画一朵小红花，把温暖继续接下去。"
    });
  });
}

function drawStarterFlower(ctx) {
  ctx.fillStyle = "#ef4037";
  [[300, 210], [385, 295], [300, 380], [215, 295]].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 62, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#ffd84b";
  ctx.beginPath();
  ctx.arc(300, 295, 48, 0, Math.PI * 2);
  ctx.fill();
}

function openVoiceModal() {
  modalTemplate("捐歌声", "用歌声传递爱与希望", `
    <div class="lyric-box">
      <b>歌曲：《阳光总在风雨后》</b><br />
      请相信有彩虹<br />
      风风雨雨都接受<br />
      我一直会在你的左右
    </div>
    <button class="record-button" type="button" data-record>♪</button>
    <span class="record-state" data-record-state>点击录制</span>
  `);

  let ready = false;
  const record = modalLayer.querySelector("[data-record]");
  const status = modalLayer.querySelector("[data-record-state]");
  const confirm = modalLayer.querySelector("[data-confirm]");
  confirm.style.opacity = "0.45";

  record.addEventListener("click", () => {
    record.classList.add("recording");
    status.textContent = "录制中 00:03";
    setTimeout(() => {
      ready = true;
      record.classList.remove("recording");
      status.textContent = "已录制，可播放或重录";
      confirm.style.opacity = "1";
      showToast("录音已完成");
    }, 900);
  });

  confirm.addEventListener("click", () => {
    if (!ready) {
      showToast("请先完成录制");
      return;
    }
    addContribution("voice", {
      label: "捐歌声",
      value: 70,
      message: "阳光总在风雨后，把希望唱给你听。"
    });
  });
}

function openSmileModal() {
  modalTemplate("捐微笑", "分享你的笑容，点亮更多心愿", `
    <p class="estimate">挑一张最灿烂的笑容上传吧</p>
    <label class="ai-beautify-option">
      <input type="checkbox" data-ai-beautify />
      <span class="toggle-knob"></span>
      <b>AI美化</b>
      <small>渲染成卡通人物造型</small>
    </label>
    <label class="upload-box">
      <span class="smile-preview" data-smile-preview>
        <span data-upload-copy>点击上传微笑照片</span>
      </span>
      <input type="file" accept="image/*" data-smile-upload />
    </label>
    <p class="ai-render-state" data-ai-render-state>未选择图片时，将保留原图效果</p>
  `);

  let ready = false;
  let aiBeautified = false;
  let uploadedUrl = "";
  const input = modalLayer.querySelector("[data-smile-upload]");
  const aiInput = modalLayer.querySelector("[data-ai-beautify]");
  const preview = modalLayer.querySelector("[data-smile-preview]");
  const stateText = modalLayer.querySelector("[data-ai-render-state]");
  const confirm = modalLayer.querySelector("[data-confirm]");
  confirm.style.opacity = "0.45";

  const renderPreview = () => {
    preview.className = `smile-preview ${aiBeautified ? "ai-beautified" : ""}`;
    preview.innerHTML = uploadedUrl
      ? `<img alt="${aiBeautified ? "AI美化后的微笑照片" : "微笑照片预览"}" src="${uploadedUrl}" />`
      : `<span data-upload-copy>点击上传微笑照片</span>`;

    if (!uploadedUrl) {
      stateText.textContent = aiBeautified ? "上传后将自动进行 AI 卡通美化" : "未选择图片时，将保留原图效果";
      return;
    }

    stateText.textContent = aiBeautified ? "AI美化完成：已生成卡通人物造型" : "已选择原图，未开启 AI 美化";
  };

  const applyAiState = () => {
    aiBeautified = aiInput.checked;
    if (uploadedUrl && aiBeautified) {
      stateText.textContent = "AI美化中...";
      preview.classList.add("is-rendering");
      setTimeout(() => {
        preview.classList.remove("is-rendering");
        renderPreview();
      }, 550);
      return;
    }
    renderPreview();
  };

  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
    uploadedUrl = URL.createObjectURL(file);
    ready = true;
    confirm.style.opacity = "1";
    applyAiState();
  });

  aiInput.addEventListener("change", applyAiState);

  confirm.addEventListener("click", () => {
    if (!ready) {
      showToast("请先上传一张微笑照片");
      return;
    }
    addContribution("smile", {
      label: "捐微笑",
      value: 60,
      message: aiBeautified ? "AI把笑容变成了卡通祝福，愿温暖继续传递。" : "愿这个笑容，也能照亮另一个今天。",
      aiBeautified
    });
  });
}

function addContribution(type, data) {
  const id = Date.now();
  const item = {
    id,
    type,
    name: "我",
    avatar: "我",
    time: "刚刚",
    likes: 0,
    ...data
  };

  if (type !== "money") {
    if (relayState.extraChance) {
      relayState.used.draw = true;
      relayState.used.voice = true;
      relayState.used.smile = true;
      relayState.extraChance = false;
    } else {
      relayState.used[type] = true;
    }
  }

  relayState.feed.unshift(item);
  relayState.filter = "all";
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.filter === "all"));
  addProgressMeters(item.value);
  closeModal();
  syncUsedButtons();
  renderFeed(id);
  showSuccess(item);
}

function showSuccess(item) {
  if (!successLayer) return;
  successLayer.innerHTML = `
    <section class="success-card" role="dialog" aria-modal="true" aria-label="捐赠成功">
      <div class="mini-dragon" aria-hidden="true">
        <span class="dragon-face">龙</span>
        <span class="heart-orbit">♥</span>
      </div>
      <h3>捐赠成功</h3>
      <p>本次接龙 <strong>${item.value}</strong> 米</p>
      <button class="primary-action success-confirm" type="button" data-close-success>确认</button>
    </section>
  `;
  successLayer.hidden = false;
  document.querySelector(".feed-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openByType(type) {
  if (!modalLayer) {
    window.location.href = withRouteVersion(`./relay.html?play=${type}`);
    return;
  }

  if (type !== "money" && relayState.used[type]) {
    showToast("今日参与次数已用完，邀请好友可额外解锁 1 次");
    return;
  }

  if (type === "money") openMoneyModal();
  if (type === "draw") openDrawModal();
  if (type === "voice") openVoiceModal();
  if (type === "smile") openSmileModal();
}

function currentPrizeGift() {
  const gifts = ["7天读书卡", "腾讯视频会员", "小红花盲盒"];
  return gifts[Math.min(progressState.tierIndex, gifts.length - 1)];
}

function openLottery() {
  if (page === "relay" && progressState.current < currentProgressTarget()) {
    showToast("奖池还未解锁，继续接龙吧");
    return;
  }

  const prizes = ["再接再厉", "5元公益金", "10元公益金", currentPrizeGift()];

  modalTemplate("幸运抽奖", `剩余抽奖次数：<span data-lottery-left>1</span> 次`, `
    <div class="lottery-wheel" data-wheel>
      ${prizes.map((prize) => `<span class="prize-label">${prize}</span>`).join("")}
      <button type="button" data-spin>开始抽奖</button>
    </div>
  `, "关闭");

  let hasSpun = false;
  modalLayer.querySelector("[data-confirm]").addEventListener("click", closeModal);
  modalLayer.querySelector("[data-spin]").addEventListener("click", () => {
    if (hasSpun) return;
    hasSpun = true;
    const wheel = modalLayer.querySelector("[data-wheel]");
    const spin = modalLayer.querySelector("[data-spin]");
    const left = modalLayer.querySelector("[data-lottery-left]");
    const prizeIndex = Math.floor(Math.random() * prizes.length);
    const prize = prizes[prizeIndex];
    const targetRotation = 360 * 4 + prizeIndex * 90 + 45;

    spin.textContent = "开奖中";
    spin.disabled = true;
    if (left) left.textContent = "0";
    wheel.style.setProperty("--spin-rotation", `${targetRotation}deg`);
    wheel.classList.add("spinning");
    setTimeout(() => {
      spin.textContent = "已抽中";
      showToast(`抽中：${prize}`);
      advanceProgressTier();
    }, 1600);
  });
}

function applyCreatedRelayDraft() {
  const params = currentParams();
  if (params.get("created") !== "1") return;

  let draft;
  try {
    draft = JSON.parse(localStorage.getItem("relayDraft") || "{}");
  } catch {
    draft = {};
  }

  const relayName = draft.name || "我的爱心龙小队";
  const slogan = draft.slogan || "每个人做一点点，世界就会改变很多";
  const starter = draft.starter || "我";
  const theme = draft.theme || "#ffb84d";
  const projectName = draft.projectName || getProjectConfig(draft.project).name;
  const plays = Array.isArray(draft.plays) && draft.plays.length ? draft.plays : ["money", "draw", "voice", "smile"];

  document.querySelector(".title-lockup .overline").textContent = `${projectName}新发起接龙`;
  document.querySelector(".title-lockup h1").textContent = relayName;
  document.querySelector(".title-lockup p:last-child").textContent = slogan;
  document.querySelector(".sponsor-card strong").textContent = `发起方：${starter}`;
  document.querySelector(".sponsor-card p").textContent = "这是一条刚刚发起的爱心接龙，邀请好友一起把善意接下去。";
  document.querySelector(".hero").style.setProperty("--created-theme", theme);

  playButtons.forEach((button) => {
    button.hidden = !plays.includes(button.dataset.play);
  });
}

function applyExistingRelayContext() {
  const params = currentParams();
  if (params.get("created") === "1") return;

  const project = getProjectConfig();
  const team = findTeam(params.get("team"), project);

  if (team) {
    document.querySelector(".title-lockup .overline").textContent = `${project.name}接龙小队`;
    document.querySelector(".title-lockup h1").textContent = team.name;
    document.querySelector(".title-lockup p:last-child").textContent = team.slogan;
    document.querySelector(".sponsor-card strong").textContent = `发起方：${team.starter}`;
    document.querySelector(".sponsor-card p").textContent = project.intro;
  } else if (params.get("project")) {
    document.querySelector(".title-lockup .overline").textContent = `${project.name}发起`;
    document.querySelector(".sponsor-card strong").textContent = `发起方：${project.name}`;
    document.querySelector(".sponsor-card p").textContent = project.intro;
  }
}

function initRelayPage() {
  applyExistingRelayContext();
  applyCreatedRelayDraft();
  renderProgress();
  renderFeed();
  syncUsedButtons();

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      relayState.filter = tab.dataset.filter;
      tabs.forEach((item) => item.classList.toggle("active", item === tab));
      renderFeed();
    });
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("created") === "1") {
    showToast("接龙已发起，快邀请好友参与吧");
  }

  const play = params.get("play");
  if (play) {
    setTimeout(() => openByType(play), 120);
  }
}

document.addEventListener("click", (event) => {
  const close = event.target.closest("[data-close-modal]");
  if (close) closeModal();

  const invite = event.target.closest("[data-invite]");
  if (invite) {
    relayState.extraChance = true;
    relayState.used.draw = false;
    relayState.used.voice = false;
    relayState.used.smile = false;
    syncUsedButtons();
    showToast("分享成功，趣味玩法已额外解锁 1 次");
  }

  const play = event.target.closest("[data-play]");
  if (play) openByType(play.dataset.play);

  const featuredCard = event.target.closest("[data-featured-index]");
  if (featuredCard) {
    openFeaturedDetail(Number(featuredCard.dataset.featuredIndex));
  }

  const featuredLike = event.target.closest("[data-like-featured]");
  if (featuredLike) {
    const index = Number(featuredLike.dataset.likeFeatured);
    featured[index].likes += 1;
    featuredLike.textContent = `♥ 点赞 ${featured[index].likes}`;
    renderFeatured();
  }

  const same = event.target.closest("[data-same], [data-featured-same], [data-success-same]");
  if (same) {
    const type = same.dataset.same || same.dataset.featuredSame || same.dataset.successSame;
    if (successLayer) successLayer.hidden = true;
    closeModal();
    openByType(type);
  }

  if (event.target.closest("[data-close-success]") && successLayer) {
    successLayer.hidden = true;
  }

  const like = event.target.closest("[data-like]");
  if (like) {
    const item = relayState.feed.find((entry) => entry.id === Number(like.dataset.like));
    if (!item) return;
    item.likes += 1;
    like.textContent = `♥ ${item.likes}`;
    like.classList.remove("pop");
    void like.offsetWidth;
    like.classList.add("pop");
  }

  if (event.target.matches("[data-open-rules]")) openRules();
  if (event.target.matches("[data-open-lottery]")) openLottery();

  const chest = event.target.closest("[data-open-chest]");
  if (chest) {
    if (progressState.current < currentProgressTarget()) {
      showToast("奖池还未解锁，继续接龙吧");
      return;
    }
    openLottery();
  }
});

modalLayer?.addEventListener("click", (event) => {
  if (event.target === modalLayer) closeModal();
});

successLayer?.addEventListener("click", (event) => {
  if (event.target === successLayer) successLayer.hidden = true;
});

renderFeatured();
setupBackButtons();
initCountdown();
if (page === "project") initProjectPage();
if (page === "create") initCreatePage();
if (page === "relay") initRelayPage();
