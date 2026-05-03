const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const outputText = document.getElementById("outputText");
const statusText = document.getElementById("statusText");
const templateLabel = document.getElementById("templateLabel");
const templateButtons = document.querySelectorAll(".template-chip");
const faqButtons = document.querySelectorAll("[data-faq]");

const templates = {
  submission: {
    label: "提交版",
    content: `我完成了一个名为 Agent Builder Lab 的 AI Agent 项目展示页，目标是帮助用户把零散的项目想法快速整理成适合答辩、提交和 GitHub 展示的成果材料。这个项目主要解决“内容有了，但表达不完整、交付不成体系”的问题，适用于课程项目、作业汇报和作品集整理场景。

在实现逻辑上，页面先从项目想法中提炼目标、场景和交付需求，再按照问题定义、方案设计、执行流程和成果价值生成结构化展示内容。最终输出不仅是一页可展示的答辩页面，还包含可复制的项目成果文案与仓库结构建议，能够直接服务于课程提交与公开展示。`
  },
  portfolio: {
    label: "作品集版",
    content: `Agent Builder Lab 是我制作的一个面向成果展示的 AI Agent 项目。它聚焦的不是“如何从零完成一个复杂系统”，而是“如何把已经存在的项目想法转化成清晰、完整、可交付的展示材料”。这让项目更适合作为课程作品、个人作品集和公开仓库首页的展示入口。

这个项目强调三项能力：第一是对需求和场景的提炼能力；第二是用 Agent 多阶段思路组织内容的能力；第三是把结果进一步包装成适合答辩与展示的最终交付物。整个实现基于纯静态前端，部署轻量，表达直接，适合快速演示与长期沉淀。`
  },
  github: {
    label: "GitHub 版",
    content: `Agent Builder Lab is a defense-ready showcase page for an AI Agent workflow that turns rough project ideas into structured deliverables. Instead of focusing only on the idea itself, the project focuses on the final mile of presentation: how to turn a concept into a clear summary, explainable workflow, and GitHub-ready materials.

The page demonstrates a lightweight pipeline: capture user intent, extract the project goal and scenario, organize the content into a problem-solution-deliverable structure, and export final copy suitable for review, submission, and repository presentation. It is built as a static frontend project for simple deployment and portfolio-friendly sharing.`
  }
};

let activeTemplate = "submission";

function setActiveTemplate(templateKey) {
  activeTemplate = templateKey;
  templateButtons.forEach((button) => {
    const isCurrent = button.dataset.template === templateKey;
    button.classList.toggle("is-active", isCurrent);
    button.setAttribute("aria-selected", String(isCurrent));
  });
  templateLabel.textContent = `当前模板：${templates[templateKey].label}`;
  statusText.textContent = "已切换模板";
}

function generateContent() {
  outputText.textContent = templates[activeTemplate].content;
  statusText.textContent = `${templates[activeTemplate].label}已生成`;
  generateBtn.textContent = "重新生成当前模板";
}

async function copyContent() {
  const text = outputText.textContent.trim();
  if (!text) {
    statusText.textContent = "没有可复制的内容";
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    statusText.textContent = "已复制到剪贴板";
    copyBtn.textContent = "复制成功";
    window.setTimeout(() => {
      copyBtn.textContent = "复制内容";
    }, 1600);
  } catch (error) {
    statusText.textContent = "复制失败，请手动复制";
  }
}

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveTemplate(button.dataset.template);
  });
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    if (!item) {
      return;
    }
    item.classList.toggle("is-open");
  });
});

generateBtn.addEventListener("click", generateContent);
copyBtn.addEventListener("click", copyContent);

setActiveTemplate(activeTemplate);
