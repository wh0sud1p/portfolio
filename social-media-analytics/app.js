"use strict";

const ranges = {
  7: {
    followers: "12,480",
    reach: "18.6k",
    engagement: "7.1%",
    posts: "6",
    values: [38, 42, 40, 50, 55, 53, 68, 72],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    topPosts: [["A simple morning routine", "Photo · 2 days ago", "4.8k"], ["Three things I'm learning", "Carousel · 4 days ago", "3.2k"], ["Workspace update", "Photo · 6 days ago", "2.7k"]],
  },
  30: {
    followers: "12,480",
    reach: "84.2k",
    engagement: "6.8%",
    posts: "24",
    values: [24, 28, 27, 38, 34, 45, 50, 48, 57, 55, 68, 72],
    labels: ["1", "4", "7", "10", "13", "16", "19", "22", "25", "28", "31", "Today"],
    topPosts: [["A simple morning routine", "Photo · 3 days ago", "8.4k"], ["Three things I'm learning", "Carousel · 9 days ago", "6.1k"], ["Workspace update", "Photo · 17 days ago", "4.7k"]],
  },
  90: {
    followers: "12,480",
    reach: "246k",
    engagement: "6.5%",
    posts: "71",
    values: [18, 22, 21, 28, 32, 29, 42, 45, 49, 48, 60, 72],
    labels: ["Sep 1", "Sep 8", "Sep 15", "Sep 22", "Oct 1", "Oct 8", "Oct 15", "Oct 22", "Nov 1", "Nov 8", "Nov 15", "Today"],
    topPosts: [["A simple morning routine", "Photo · 5 days ago", "8.4k"], ["Three things I'm learning", "Carousel · 21 days ago", "6.1k"], ["Workspace update", "Photo · 42 days ago", "5.2k"]],
  },
};

const ns = "http://www.w3.org/2000/svg";
const chart = document.querySelector("#growth-chart");
const topPosts = document.querySelector("#top-posts");
const rangeButtons = Array.from(document.querySelectorAll("[data-range]"));

function addSvgElement(parent, tag, attributes = {}) {
  const element = document.createElementNS(ns, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, String(value)));
  parent.append(element);
  return element;
}

function renderChart(values, labels) {
  chart.replaceChildren();
  const left = 44;
  const right = 700;
  const top = 18;
  const bottom = 210;
  [0, 1, 2, 3].forEach((step) => {
    const y = top + ((bottom - top) / 3) * step;
    addSvgElement(chart, "line", { x1: left, y1: y, x2: right, y2: y, class: "grid-line" });
  });

  const points = values.map((value, index) => {
    const x = left + ((right - left) / (values.length - 1)) * index;
    const y = bottom - (value / 100) * (bottom - top);
    return [x, y];
  });
  const path = points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  addSvgElement(chart, "path", { d: path, class: "data-line" });
  points.forEach(([x, y]) => addSvgElement(chart, "circle", { cx: x, cy: y, r: 4, class: "data-point" }));

  const labelStep = Math.ceil(labels.length / 6);
  labels.forEach((label, index) => {
    if (index % labelStep !== 0 && index !== labels.length - 1) {
      return;
    }
    const x = left + ((right - left) / (labels.length - 1)) * index;
    const text = addSvgElement(chart, "text", { x, y: 240, "text-anchor": "middle" });
    text.textContent = label;
  });
}

function renderPosts(posts) {
  topPosts.replaceChildren();
  posts.forEach(([titleText, metaText, reachText]) => {
    const row = document.createElement("article");
    row.className = "post-row";
    const text = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "post-row__title";
    title.textContent = titleText;
    const meta = document.createElement("p");
    meta.className = "post-row__meta";
    meta.textContent = metaText;
    text.append(title, meta);
    const reach = document.createElement("span");
    reach.className = "post-row__reach";
    reach.textContent = reachText;
    row.append(text, reach);
    topPosts.append(row);
  });
}

function renderRange(range) {
  const data = ranges[range];
  document.querySelector("#range-label").textContent = range;
  document.querySelector("#followers").textContent = data.followers;
  document.querySelector("#reach").textContent = data.reach;
  document.querySelector("#engagement").textContent = data.engagement;
  document.querySelector("#posts").textContent = data.posts;
  renderChart(data.values, data.labels);
  renderPosts(data.topPosts);
}

rangeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    rangeButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderRange(button.dataset.range);
  });
});

renderRange("30");
