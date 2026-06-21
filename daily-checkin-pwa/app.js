const CHECKIN_STORAGE_KEY = "dailyCheckinData";
const REVIEW_STORAGE_KEY = "dailyReviewData";
const PLAN_STORAGE_KEY = "tomorrowPlanData";
const BACKUP_VERSION = "1.0.0";

const taskTemplates = {
  weekday: {
    type: "weekday",
    name: "工作日",
    groups: [
      {
        id: "morning",
        group: "早晨",
        timeHint: "7:00 - 8:40",
        items: [
          { id: "wakeWater", time: "7:00—7:05", start: "07:00", end: "07:05", name: "起床喝水", core: false },
          { id: "warmup", time: "7:05—7:10", start: "07:05", end: "07:10", name: "热身5分钟", core: false },
          { id: "homeWorkout", time: "7:10—7:35", start: "07:10", end: "07:35", name: "居家训练25分钟", core: true },
          { id: "stretch", time: "7:35—7:40", start: "07:35", end: "07:40", name: "拉伸放松", core: false },
          { id: "washDress", time: "7:40—8:10", start: "07:40", end: "08:10", name: "洗澡、换衣服、整理形象", core: false },
          { id: "breakfast", time: "8:10—8:25", start: "08:10", end: "08:25", name: "早餐", core: false },
          { id: "morningEnglish", time: "8:25—8:40", start: "08:25", end: "08:40", name: "英语跟读15分钟", core: true },
          { id: "goWork", time: "8:40", start: "08:40", end: "09:00", name: "出门上班", core: false }
        ]
      },
      {
        id: "afterWork",
        group: "下班后",
        timeHint: "18:00 - 23:00",
        items: [
          { id: "homeRest", time: "18:00—18:30", start: "18:00", end: "18:30", name: "到家休息", core: false },
          { id: "dinner", time: "18:30—19:10", start: "18:30", end: "19:10", name: "晚饭", core: false },
          { id: "walkPodcast", time: "19:10—19:30", start: "19:10", end: "19:30", name: "散步 + 投资/商业播客", core: false },
          { id: "investmentReading", time: "19:30—20:00", start: "19:30", end: "20:00", name: "投资阅读30分钟", core: true },
          { id: "investmentNotes", time: "20:00—20:20", start: "20:00", end: "20:20", name: "投资笔记20分钟", core: true },
          { id: "nightEnglish", time: "20:20—20:45", start: "20:20", end: "20:45", name: "英语练习25分钟", core: true },
          { id: "customerReview", time: "20:45—21:05", start: "20:45", end: "21:05", name: "客户复盘20分钟", core: true },
          { id: "logisticsCreation", time: "21:05—21:30", start: "21:05", end: "21:30", name: "货代知识 / 内容创作", core: false },
          { id: "showerRelax", time: "21:30—22:05", start: "21:30", end: "22:05", name: "洗澡放松", core: false },
          { id: "planAccount", time: "22:05—22:20", start: "22:05", end: "22:20", name: "明日计划 + 记账", core: false },
          { id: "bedReading", time: "22:20—22:45", start: "22:20", end: "22:45", name: "睡前轻阅读", core: false },
          { id: "sleep", time: "23:00前", start: "22:45", end: "23:59", name: "睡觉", core: true }
        ]
      }
    ]
  },
  saturday: {
    type: "saturday",
    name: "周六成长日",
    groups: [
      {
        id: "saturdayGrowth",
        group: "周六成长日",
        timeHint: "8:30 - 23:00",
        items: [
          { id: "satWakeBreakfast", time: "8:30—9:00", start: "08:30", end: "09:00", name: "起床 + 早餐", core: false },
          { id: "satLightExercise", time: "9:00—9:30", start: "09:00", end: "09:30", name: "轻运动 / 散步", core: true },
          { id: "satInvestmentReading", time: "10:00—10:45", start: "10:00", end: "10:45", name: "投资深度阅读", core: true },
          { id: "satInvestmentNotes", time: "10:45—11:05", start: "10:45", end: "11:05", name: "投资笔记", core: true },
          { id: "satEnglishReview", time: "14:30—15:00", start: "14:30", end: "15:00", name: "英语复习", core: true },
          { id: "satCustomerMaterial", time: "15:00—15:30", start: "15:00", end: "15:30", name: "整理客户 / 内容素材", core: false },
          { id: "satWeeklyReview", time: "20:30—21:00", start: "20:30", end: "21:00", name: "一周复盘", core: true },
          { id: "satLightReading", time: "22:30前", start: "21:00", end: "22:30", name: "睡前轻阅读", core: false },
          { id: "satSleep", time: "23:00前", start: "22:30", end: "23:59", name: "睡觉", core: false }
        ]
      }
    ]
  },
  sunday: {
    type: "sunday",
    name: "周日恢复日",
    groups: [
      {
        id: "sundayRecovery",
        group: "周日恢复日",
        timeHint: "9:00 - 23:00",
        items: [
          { id: "sunWakeBreakfast", time: "9:00—9:30", start: "09:00", end: "09:30", name: "起床 + 早餐", core: false },
          { id: "sunWalkStretch", time: "10:00—10:30", start: "10:00", end: "10:30", name: "散步 / 拉伸", core: true },
          { id: "sunFinance", time: "14:30—15:00", start: "14:30", end: "15:00", name: "财务记账汇总", core: true },
          { id: "sunNextWeekPlan", time: "15:00—15:30", start: "15:00", end: "15:30", name: "下周计划", core: true },
          { id: "sunReading", time: "20:30—21:00", start: "20:30", end: "21:00", name: "自由阅读 / 轻阅读", core: true },
          { id: "sunRelax", time: "22:30前", start: "21:00", end: "22:30", name: "放松准备睡觉", core: false },
          { id: "sunSleep", time: "23:00前", start: "22:30", end: "23:59", name: "睡觉", core: true }
        ]
      }
    ]
  },
  rest: {
    type: "rest",
    name: "休息日",
    groups: [
      {
        id: "restDay",
        group: "休息日",
        timeHint: "轻量完成",
        items: [
          { id: "restStretch", time: "全天", start: "00:00", end: "20:30", name: "休息 / 拉伸", core: true },
          { id: "restPlan", time: "20:30—22:30", start: "20:30", end: "22:30", name: "明日计划", core: true },
          { id: "restSleep", time: "23:00前", start: "22:30", end: "23:59", name: "23点前睡觉", core: true }
        ]
      }
    ]
  }
};

const reviewGroups = [
  {
    containerId: "timeReviewFields",
    fields: [
      { id: "morningState", label: "早上状态", placeholder: "例如：早上起床状态、健身有没有完成、精神怎么样" },
      { id: "forenoonReview", label: "上午复盘", placeholder: "例如：上午做了什么、遇到什么问题、状态如何" },
      { id: "noonReview", label: "中午复盘", placeholder: "例如：中午有没有休息好、有没有听播客、下午准备做什么" },
      { id: "afternoonReview", label: "下午复盘", placeholder: "例如：下午主要做了什么、有什么收获、有什么问题" },
      { id: "eveningReview", label: "晚上复盘", placeholder: "例如：晚上学习、英语、阅读、复盘完成情况" },
      { id: "dailySummary", label: "今日总结", placeholder: "例如：今天整体表现、情绪、效率、最重要的收获" }
    ]
  },
  {
    containerId: "growthReviewFields",
    fields: [
      { id: "investmentKnowledge", label: "今天学到的投资知识", placeholder: "写下一个今天真正学到的投资知识点" },
      { id: "englishPractice", label: "今天练习的英语内容", placeholder: "句子、话题、跟读材料或表达" },
      { id: "readingContent", label: "今天阅读内容", placeholder: "书名、章节、印象深的内容" },
      { id: "podcastGain", label: "今天播客收获", placeholder: "听了什么，有什么启发" },
      { id: "goodThings", label: "今天做得好的地方", placeholder: "记录值得继续保持的动作" },
      { id: "improvements", label: "今天需要改进的地方", placeholder: "明天可以怎么做得更好" }
    ]
  },
  {
    containerId: "stateReviewFields",
    fields: [
      { id: "energyState", label: "今日精神状态", placeholder: "例如：清醒、疲惫、一般、下午困" },
      { id: "moodState", label: "今日情绪状态", placeholder: "例如：稳定、焦虑、开心、低落" },
      { id: "pressureSource", label: "今日压力来源", placeholder: "压力来自哪里，是否能拆解" },
      { id: "selfScore", label: "今日自我评分，1—10分", type: "number", placeholder: "例如：8" }
    ]
  }
];

const planGroups = [
  {
    containerId: "topPlanFields",
    fields: [
      { id: "topThing1", label: "重要事项1", placeholder: "明天最重要的一件事" },
      { id: "topThing2", label: "重要事项2", placeholder: "第二件重要事项" },
      { id: "topThing3", label: "重要事项3", placeholder: "第三件重要事项" }
    ]
  },
  {
    containerId: "studyPlanFields",
    fields: [
      { id: "englishPlan", label: "明天英语学习内容", placeholder: "句子、跟读材料、话题或练习方式" },
      { id: "investmentReadingPlan", label: "明天投资阅读内容", placeholder: "要读的投资书、文章、章节或页数" },
      { id: "logisticsPlan", label: "明天货代知识学习内容", placeholder: "要学的概念、流程或案例" },
      { id: "podcastTopic", label: "明天播客主题", placeholder: "通勤或散步时听什么" }
    ]
  },
  {
    containerId: "lifePlanFields",
    fields: [
      { id: "fitnessPlan", label: "明天健身安排", placeholder: "训练内容、强度或注意事项" },
      { id: "routineReminder", label: "明天作息提醒", placeholder: "起床、睡觉、吃饭或休息提醒" },
      { id: "lifeAttention", label: "明天需要注意的事情", placeholder: "生活上需要提前留意的点" }
    ]
  },
  {
    containerId: "workPlanFields",
    fields: [
      { id: "followFocus", label: "明天重点跟进的事情", placeholder: "简单列出重点事项即可" },
      { id: "quoteWork", label: "明天需要报价/整理的事情", placeholder: "报价、资料整理或费用确认" },
      { id: "visitPlan", label: "明天扫楼/拜访安排", placeholder: "地点、路线或拜访对象" },
      { id: "workReminder", label: "其他工作提醒", placeholder: "其他不想忘记的工作事项" }
    ]
  }
];

let selectedReviewDate = getTodayKey();
let selectedPlanDate = getTodayKey();
let currentCalendarDate = new Date();
let selectedCalendarDate = getTodayKey();

function getTodayKey() {
  return formatDateKey(new Date());
}

function getDateKeyByOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return formatDateKey(date);
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDisplayDate(dateKey) {
  const date = parseDateKey(dateKey);
  const weekMap = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${weekMap[date.getDay()]}`;
}

function getPreviousDateKey(dateKey) {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() - 1);
  return formatDateKey(date);
}

function timeToMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function getNowMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function loadJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch (error) {
    return {};
  }
}

function saveJson(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadCheckinData() {
  return loadJson(CHECKIN_STORAGE_KEY);
}

function saveCheckinData(data) {
  saveJson(CHECKIN_STORAGE_KEY, data);
}

function loadReviewData() {
  return loadJson(REVIEW_STORAGE_KEY);
}

function saveReviewData(data) {
  saveJson(REVIEW_STORAGE_KEY, data);
}

function loadPlanData() {
  return loadJson(PLAN_STORAGE_KEY);
}

function savePlanData(data) {
  saveJson(PLAN_STORAGE_KEY, data);
}

function getDefaultTemplateType(dateKey) {
  const day = parseDateKey(dateKey).getDay();
  if (day === 6) return "saturday";
  if (day === 0) return "sunday";
  return "weekday";
}

function normalizeDayData(rawDayData, dateKey) {
  const fallbackType = getDefaultTemplateType(dateKey);

  if (!rawDayData || typeof rawDayData !== "object") {
    return {
      completedTasks: {},
      templateType: fallbackType,
      isRestDay: false,
      isGameDay: false,
      success: false
    };
  }

  const completedTasks = rawDayData.completedTasks && typeof rawDayData.completedTasks === "object"
    ? rawDayData.completedTasks
    : Object.keys(rawDayData).reduce((tasks, key) => {
        if (rawDayData[key] === true) tasks[key] = true;
        return tasks;
      }, {});

  return {
    completedTasks,
    templateType: rawDayData.templateType || fallbackType,
    isRestDay: rawDayData.isRestDay === true,
    isGameDay: rawDayData.isGameDay === true,
    success: rawDayData.success === true,
    updatedAt: rawDayData.updatedAt
  };
}

function getTemplateForDay(dateKey, dayData) {
  if (dayData && dayData.isRestDay) return taskTemplates.rest;
  const templateType = dayData && dayData.templateType ? dayData.templateType : getDefaultTemplateType(dateKey);
  return taskTemplates[templateType] || taskTemplates.weekday;
}

function getTemplateItems(template) {
  return template.groups.flatMap(group => group.items);
}

function getCoreTemplateItems(template) {
  return getTemplateItems(template).filter(item => item.core);
}

function calculateSuccessForDay(dayData, template) {
  return getCoreTemplateItems(template).every(task => dayData.completedTasks[task.id] === true);
}

function syncDayData(dateKey) {
  const data = loadCheckinData();
  const dayData = normalizeDayData(data[dateKey], dateKey);

  if (!dayData.isRestDay) {
    dayData.templateType = getDefaultTemplateType(dateKey);
  } else {
    dayData.templateType = "rest";
  }

  const template = getTemplateForDay(dateKey, dayData);
  dayData.success = calculateSuccessForDay(dayData, template);
  data[dateKey] = dayData;
  saveCheckinData(data);

  return dayData;
}

function getTodayCheckinData() {
  return syncDayData(getTodayKey());
}

function saveTodayCheckinData(dayData) {
  const data = loadCheckinData();
  const today = getTodayKey();
  const template = getTemplateForDay(today, dayData);

  dayData.templateType = dayData.isRestDay ? "rest" : getDefaultTemplateType(today);
  dayData.success = calculateSuccessForDay(dayData, template);
  dayData.updatedAt = new Date().toISOString();
  data[today] = dayData;
  saveCheckinData(data);
}

function updateTask(taskId, checked) {
  const dayData = getTodayCheckinData();
  dayData.completedTasks[taskId] = checked;
  saveTodayCheckinData(dayData);
  renderCheckin();
}

function isDaySuccess(dateKey, rawDayData) {
  const dayData = normalizeDayData(rawDayData, dateKey);
  const template = getTemplateForDay(dateKey, dayData);
  return calculateSuccessForDay(dayData, template);
}

function calculateCurrentStreak(data) {
  let streak = 0;
  let dateKey = getTodayKey();

  for (let i = 0; i < 365; i++) {
    if (isDaySuccess(dateKey, data[dateKey])) {
      streak += 1;
      dateKey = getPreviousDateKey(dateKey);
    } else {
      break;
    }
  }

  return streak;
}

function calculateBestStreak(data) {
  const keys = Object.keys(data).sort();
  let best = 0;
  let current = 0;
  let previousDate = null;

  keys.forEach(key => {
    if (!isDaySuccess(key, data[key])) {
      current = 0;
      previousDate = null;
      return;
    }

    const currentDate = parseDateKey(key);

    if (!previousDate) {
      current = 1;
    } else {
      const diffDays = Math.round((currentDate - previousDate) / 86400000);
      current = diffDays === 1 ? current + 1 : 1;
    }

    best = Math.max(best, current);
    previousDate = currentDate;
  });

  return best;
}

function getCurrentTask(template) {
  const nowMinutes = getNowMinutes();

  return getTemplateItems(template).find(task => {
    const start = timeToMinutes(task.start);
    const end = timeToMinutes(task.end);
    return nowMinutes >= start && nowMinutes < end;
  }) || null;
}

function getCurrentTaskText(template) {
  const currentTask = getCurrentTask(template);

  if (currentTask) return `${currentTask.time} ${currentTask.name}`;

  const nowMinutes = getNowMinutes();
  const firstTask = getTemplateItems(template)[0];

  if (firstTask && nowMinutes < timeToMinutes(firstTask.start)) return "还没到第一个任务，先保持节奏";
  return "当前没有固定任务，按今天的模板继续推进";
}

function renderDateAndTemplate(dayData, template) {
  document.getElementById("todayDate").textContent = formatDisplayDate(getTodayKey());
  document.getElementById("templateNameText").textContent = `今日模板：${template.name}`;
  document.getElementById("currentTaskText").textContent = getCurrentTaskText(template);
  document.getElementById("gameDayNote").hidden = !dayData.isGameDay;
}

function renderDayMode(dayData) {
  const restButton = document.getElementById("toggleRestDayButton");
  const gameButton = document.getElementById("toggleGameDayButton");
  const tip = document.getElementById("dayModeTip");

  restButton.classList.toggle("is-active", dayData.isRestDay);
  gameButton.classList.toggle("is-active", dayData.isGameDay);
  restButton.textContent = dayData.isRestDay ? "取消休息日" : "今日设为休息日";
  gameButton.textContent = dayData.isGameDay ? "取消游戏日" : "标记游戏日";
  tip.textContent = dayData.isRestDay
    ? "今天是休息日：完成休息 / 拉伸、明日计划、23点前睡觉，也算打卡成功。"
    : "工作日、周六、周日会自动切换任务模板。游戏日不会改变核心任务判断。";
}

function renderTasks(dayData, template) {
  const container = document.getElementById("taskContainer");
  const currentTask = getCurrentTask(template);
  container.innerHTML = "";

  template.groups.forEach(group => {
    const section = document.createElement("section");
    section.className = "section task-section";

    const title = document.createElement("div");
    title.className = "section-title";
    title.innerHTML = `
      <span>${group.group}</span>
      <span class="section-subtitle">${group.timeHint}</span>
    `;
    section.appendChild(title);

    const taskList = document.createElement("div");
    taskList.className = "task-list";

    group.items.forEach(item => {
      const row = document.createElement("div");
      row.className = "task";
      if (currentTask && currentTask.id === item.id) row.classList.add("is-current");
      if (dayData.completedTasks[item.id] === true) row.classList.add("is-complete");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `task-${item.id}`;
      checkbox.checked = dayData.completedTasks[item.id] === true;
      checkbox.addEventListener("change", () => updateTask(item.id, checkbox.checked));

      const time = document.createElement("div");
      time.className = "task-time";
      time.textContent = item.time;

      const label = document.createElement("label");
      label.setAttribute("for", checkbox.id);
      label.innerHTML = `${item.name}${item.core ? '<span class="core-tag">核心</span>' : ""}`;

      row.append(time, label, checkbox);
      taskList.appendChild(row);
    });

    section.appendChild(taskList);
    container.appendChild(section);
  });
}

function getMotivationText(percent, todaySuccess) {
  if (todaySuccess) return "今日核心任务已完成，连续打卡 +1 🔥";
  if (percent === 0) return "今天从第一步开始。";
  if (percent < 50) return "已经开始了，继续推进。";
  if (percent < 80) return "完成一半以上，很稳。";
  if (percent < 100) return "快完成了，再坚持一下。";
  return "今日完成，继续保持！";
}

function renderStats(dayData, template) {
  const data = loadCheckinData();
  const allTasks = getTemplateItems(template);
  const completed = allTasks.filter(task => dayData.completedTasks[task.id] === true).length;
  const todaySuccess = calculateSuccessForDay(dayData, template);
  const currentStreak = calculateCurrentStreak(data);
  const bestStreak = calculateBestStreak(data);
  const percent = allTasks.length ? Math.round((completed / allTasks.length) * 100) : 0;

  document.getElementById("progressText").textContent = `${completed}/${allTasks.length} · ${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;
  document.getElementById("motivationText").textContent = getMotivationText(percent, todaySuccess);
  document.getElementById("todayStatus").innerHTML = todaySuccess
    ? '<span class="success">成功 ✅</span>'
    : '<span class="fail">未完成</span>';
  document.getElementById("currentStreak").textContent = `${currentStreak}天`;
  document.getElementById("bestStreak").textContent = `${bestStreak}天`;
}

function renderCheckinHistory() {
  const data = loadCheckinData();
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  for (let offset = 0; offset > -7; offset--) {
    const key = getDateKeyByOffset(offset);
    const dayData = normalizeDayData(data[key], key);
    const template = getTemplateForDay(key, dayData);
    const allTasks = getTemplateItems(template);
    const completed = allTasks.filter(task => dayData.completedTasks[task.id] === true).length;
    const success = calculateSuccessForDay(dayData, template);
    const templateLabel = dayData.isRestDay ? "休息日" : template.name;

    const row = document.createElement("div");
    row.className = "history-item";
    row.innerHTML = `
      <span>
        <span class="history-date">${key}</span>
        <span class="history-template">${templateLabel}</span>
      </span>
      <span class="history-status">${completed}/${allTasks.length} ${success ? "已成功" : "未完成"}</span>
    `;

    historyList.appendChild(row);
  }
}

function toggleRestDay() {
  const dayData = getTodayCheckinData();
  dayData.isRestDay = !dayData.isRestDay;
  saveTodayCheckinData(dayData);
  renderCheckin();
}

function toggleGameDay() {
  const dayData = getTodayCheckinData();
  dayData.isGameDay = !dayData.isGameDay;
  saveTodayCheckinData(dayData);
  renderCheckin();
}

function resetToday() {
  if (!confirm("确定要重置今天的打卡吗？")) return;

  const data = loadCheckinData();
  const today = getTodayKey();
  const current = normalizeDayData(data[today], today);

  data[today] = {
    completedTasks: {},
    templateType: current.isRestDay ? "rest" : getDefaultTemplateType(today),
    isRestDay: current.isRestDay,
    isGameDay: current.isGameDay,
    success: false,
    updatedAt: new Date().toISOString()
  };
  saveCheckinData(data);
  renderCheckin();
}

function renderCheckin() {
  const dayData = getTodayCheckinData();
  const template = getTemplateForDay(getTodayKey(), dayData);

  renderDateAndTemplate(dayData, template);
  renderDayMode(dayData);
  renderTasks(dayData, template);
  renderStats(dayData, template);
  renderCheckinHistory();
  renderCalendar();
}

function createField(field) {
  const label = document.createElement("label");
  label.className = "field";

  const text = document.createElement("span");
  text.textContent = field.label;

  const input = field.type === "number"
    ? document.createElement("input")
    : document.createElement("textarea");

  input.id = field.id;
  input.name = field.id;
  input.placeholder = field.placeholder || "";

  if (field.type === "number") {
    input.type = "number";
    input.min = "1";
    input.max = "10";
    input.inputMode = "numeric";
  } else {
    input.rows = 3;
  }

  label.append(text, input);
  return label;
}

function renderFieldGroups(groups) {
  groups.forEach(group => {
    const container = document.getElementById(group.containerId);
    container.innerHTML = "";
    group.fields.forEach(field => {
      container.appendChild(createField(field));
    });
  });
}

function getFieldIds(groups, extraIds) {
  return [
    ...groups.flatMap(group => group.fields.map(field => field.id)),
    ...extraIds
  ];
}

function getValues(ids) {
  return ids.reduce((values, id) => {
    const input = document.getElementById(id);
    values[id] = input ? input.value.trim() : "";
    return values;
  }, {});
}

function fillValues(ids, record) {
  ids.forEach(id => {
    const input = document.getElementById(id);
    if (input) input.value = record[id] || "";
  });
}

function hasAnyContent(record) {
  return record && Object.entries(record).some(([key, value]) => {
    return key !== "updatedAt" && String(value || "").trim() !== "";
  });
}

function getReviewInputIds() {
  return getFieldIds(reviewGroups, ["reviewOtherNotes"]);
}

function fillReviewForm(dateKey) {
  const reviews = loadReviewData();
  const record = reviews[dateKey] || {};

  selectedReviewDate = dateKey;
  document.getElementById("reviewDateText").textContent = formatDisplayDate(dateKey);
  fillValues(getReviewInputIds(), record);

  const hasRecord = hasAnyContent(reviews[dateKey]);
  document.getElementById("reviewEmptyNote").hidden = hasRecord || dateKey === getTodayKey();
  renderReviewHistory();
}

function saveReview(event) {
  event.preventDefault();

  const reviews = loadReviewData();
  const values = getValues(getReviewInputIds());
  values.updatedAt = new Date().toISOString();

  reviews[selectedReviewDate] = values;
  saveReviewData(reviews);
  document.getElementById("reviewEmptyNote").hidden = true;
  renderReviewHistory();
  renderCalendar();
  alert("复盘已保存。");
}

function clearTodayReview() {
  if (!confirm("确定要清空今天的复盘吗？")) return;

  const reviews = loadReviewData();
  delete reviews[getTodayKey()];
  saveReviewData(reviews);
  fillReviewForm(getTodayKey());
  renderCalendar();
}

function renderReviewHistory() {
  renderHistoryButtons({
    storageData: loadReviewData(),
    containerId: "reviewHistoryList",
    selectedDate: selectedReviewDate,
    onClick: fillReviewForm
  });
}

function getPlanInputIds() {
  return getFieldIds(planGroups, ["planOtherNotes"]);
}

function fillPlanForm(dateKey) {
  const plans = loadPlanData();
  const record = plans[dateKey] || {};

  selectedPlanDate = dateKey;
  document.getElementById("planDateText").textContent = `${formatDisplayDate(dateKey)} 记录的明日计划`;
  fillValues(getPlanInputIds(), record);

  const hasRecord = hasAnyContent(plans[dateKey]);
  document.getElementById("planEmptyNote").hidden = hasRecord || dateKey === getTodayKey();
  renderPlanHistory();
}

function savePlan(event) {
  event.preventDefault();

  const plans = loadPlanData();
  const values = getValues(getPlanInputIds());
  values.updatedAt = new Date().toISOString();

  plans[selectedPlanDate] = values;
  savePlanData(plans);
  document.getElementById("planEmptyNote").hidden = true;
  renderPlanHistory();
  renderCalendar();
  alert("明日计划已保存。");
}

function clearTodayPlan() {
  if (!confirm("确定要清空今天填写的明日计划吗？")) return;

  const plans = loadPlanData();
  delete plans[getTodayKey()];
  savePlanData(plans);
  fillPlanForm(getTodayKey());
  renderCalendar();
}

function renderPlanHistory() {
  renderHistoryButtons({
    storageData: loadPlanData(),
    containerId: "planHistoryList",
    selectedDate: selectedPlanDate,
    onClick: fillPlanForm
  });
}

function renderHistoryButtons({ storageData, containerId, selectedDate, onClick }) {
  const historyList = document.getElementById(containerId);
  historyList.innerHTML = "";

  for (let offset = 0; offset > -7; offset--) {
    const key = getDateKeyByOffset(offset);
    const hasRecord = hasAnyContent(storageData[key]);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-button";
    if (key === selectedDate) button.classList.add("is-selected");
    if (hasRecord) button.classList.add("has-record");
    button.innerHTML = `
      <span class="history-date">${key}</span>
      <span class="history-status">${hasRecord ? "已记录" : "暂无记录"}</span>
    `;
    button.addEventListener("click", () => onClick(key));

    historyList.appendChild(button);
  }
}

function getRecordSummary(record, maxItems = 3) {
  if (!record) return "暂无记录";

  const values = Object.entries(record)
    .filter(([key, value]) => key !== "updatedAt" && String(value || "").trim() !== "")
    .map(([, value]) => String(value).trim());

  if (!values.length) return "暂无记录";
  return values.slice(0, maxItems).join("；");
}

function getCalendarDayInfo(dateKey) {
  const checkinData = loadCheckinData();
  const reviewData = loadReviewData();
  const planData = loadPlanData();
  const rawDayData = checkinData[dateKey];
  const dayData = normalizeDayData(rawDayData, dateKey);
  const template = getTemplateForDay(dateKey, dayData);
  const allTasks = getTemplateItems(template);
  const completedTasks = allTasks.filter(task => dayData.completedTasks[task.id] === true);
  const incompleteTasks = allTasks.filter(task => dayData.completedTasks[task.id] !== true);
  const success = calculateSuccessForDay(dayData, template);
  const percent = allTasks.length ? Math.round((completedTasks.length / allTasks.length) * 100) : 0;
  const hasReview = hasAnyContent(reviewData[dateKey]);
  const hasPlan = hasAnyContent(planData[dateKey]);
  const hasCheckin = Boolean(rawDayData);

  return {
    dateKey,
    dayData,
    template,
    allTasks,
    completedTasks,
    incompleteTasks,
    success,
    percent,
    hasReview,
    hasPlan,
    hasCheckin,
    reviewRecord: reviewData[dateKey],
    planRecord: planData[dateKey]
  };
}

function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  const monthText = document.getElementById("calendarMonthText");
  if (!grid || !monthText) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const todayKey = getTodayKey();

  monthText.textContent = `${year}年${month + 1}月`;
  grid.innerHTML = "";

  for (let i = 0; i < firstDay.getDay(); i++) {
    const empty = document.createElement("div");
    empty.className = "calendar-day is-empty";
    grid.appendChild(empty);
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const dateKey = formatDateKey(new Date(year, month, day));
    const info = getCalendarDayInfo(dateKey);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    if (dateKey === todayKey) button.classList.add("is-today");
    if (dateKey === selectedCalendarDate) button.classList.add("is-selected");
    if (info.success) button.classList.add("is-success");
    if (info.dayData.isRestDay) button.classList.add("is-rest");

    button.innerHTML = `
      <div class="calendar-date-number">${day}</div>
      <div class="calendar-badges">
        ${info.success ? '<span class="calendar-badge success-dot"></span>' : ""}
        ${info.dayData.isRestDay ? '<span class="calendar-badge rest-dot"></span>' : ""}
        ${info.dayData.isGameDay ? '<span class="calendar-badge game-dot"></span>' : ""}
        ${info.hasReview ? '<span class="calendar-note">✎</span>' : ""}
        ${info.hasPlan ? '<span class="calendar-note">□</span>' : ""}
      </div>
    `;

    button.addEventListener("click", () => {
      selectedCalendarDate = dateKey;
      renderCalendar();
      renderCalendarDetail(dateKey);
    });

    grid.appendChild(button);
  }

  renderCalendarDetail(selectedCalendarDate);
}

function renderTaskList(title, tasks) {
  if (!tasks.length) return `<div class="detail-pill">${title}：无</div>`;

  return `
    <div class="detail-pill">${title}</div>
    <ul class="detail-list">
      ${tasks.map(task => `<li>${task.time} ${task.name}</li>`).join("")}
    </ul>
  `;
}

function renderCalendarDetail(dateKey) {
  const detail = document.getElementById("calendarDetail");
  if (!detail) return;

  const info = getCalendarDayInfo(dateKey);
  const hasAnyRecord = info.hasCheckin || info.hasReview || info.hasPlan;

  if (!hasAnyRecord) {
    detail.innerHTML = `
      <div class="detail-grid">
        <div class="detail-pill">${formatDisplayDate(dateKey)}</div>
        <p class="empty-note">这天还没有记录。</p>
      </div>
    `;
    return;
  }

  detail.innerHTML = `
    <div class="detail-grid">
      <div class="detail-pill">${formatDisplayDate(dateKey)}</div>
      <div class="detail-pill">当天模板：${info.dayData.isRestDay ? "休息日" : info.template.name}</div>
      <div class="detail-pill">完成率：${info.completedTasks.length}/${info.allTasks.length} · ${info.percent}%</div>
      <div class="detail-pill">打卡状态：${info.success ? "已成功 ✅" : "未完成"}</div>
      ${renderTaskList("已完成任务", info.completedTasks)}
      ${renderTaskList("未完成任务", info.incompleteTasks)}
      <div class="detail-pill">复盘摘要：${getRecordSummary(info.reviewRecord)}</div>
      <div class="detail-pill">计划摘要：${getRecordSummary(info.planRecord)}</div>
      <div class="detail-actions">
        <button class="button soft-button" type="button" id="calendarViewCheckinButton">打卡详情</button>
        <button class="button soft-button" type="button" id="calendarViewReviewButton">看复盘</button>
        <button class="button soft-button" type="button" id="calendarViewPlanButton">看计划</button>
      </div>
    </div>
  `;

  document.getElementById("calendarViewCheckinButton").addEventListener("click", () => {
    if (dateKey === getTodayKey()) {
      switchPage("checkinPage");
    } else {
      alert("打卡页目前编辑今天；历史打卡详情已显示在日历详情里。");
    }
  });
  document.getElementById("calendarViewReviewButton").addEventListener("click", () => {
    fillReviewForm(dateKey);
    switchPage("reviewPage");
  });
  document.getElementById("calendarViewPlanButton").addEventListener("click", () => {
    fillPlanForm(dateKey);
    switchPage("tomorrowPlanPage");
  });
}

function getBackupData() {
  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    dailyCheckinData: loadCheckinData(),
    dailyReviewData: loadReviewData(),
    tomorrowPlanData: loadPlanData()
  };
}

function exportBackup() {
  const backup = getBackupData();
  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `ryan-daily-backup-${getTodayKey()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBackupFromFile(file) {
  if (!file) return;

  if (!confirm("导入会覆盖当前本地数据，是否继续？")) {
    document.getElementById("backupFileInput").value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = event => {
    try {
      const backup = JSON.parse(event.target.result);

      if (!backup || typeof backup !== "object") {
        throw new Error("备份文件格式不正确。");
      }

      saveCheckinData(backup.dailyCheckinData || {});
      saveReviewData(backup.dailyReviewData || {});
      savePlanData(backup.tomorrowPlanData || {});

      alert("导入成功，页面即将刷新。");
      window.location.reload();
    } catch (error) {
      alert("导入失败，请确认选择的是正确的备份 JSON 文件。");
    } finally {
      document.getElementById("backupFileInput").value = "";
    }
  };

  reader.onerror = () => {
    alert("读取文件失败，请重新选择备份文件。");
    document.getElementById("backupFileInput").value = "";
  };

  reader.readAsText(file, "utf-8");
}

function clearAllData() {
  const firstConfirm = confirm("确定要清空全部数据吗？这会删除打卡、复盘和明日计划记录。");
  if (!firstConfirm) return;

  const secondConfirm = confirm("请再次确认：清空后无法恢复。建议先导出备份。是否继续清空？");
  if (!secondConfirm) return;

  localStorage.removeItem(CHECKIN_STORAGE_KEY);
  localStorage.removeItem(REVIEW_STORAGE_KEY);
  localStorage.removeItem(PLAN_STORAGE_KEY);

  alert("全部数据已清空，页面即将刷新。");
  window.location.reload();
}

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("page-active", page.id === pageId);
  });

  document.querySelectorAll(".nav-button").forEach(button => {
    button.classList.toggle("nav-active", button.dataset.page === pageId);
  });

  if (pageId === "checkinPage") renderCheckin();
  if (pageId === "reviewPage") fillReviewForm(selectedReviewDate);
  if (pageId === "tomorrowPlanPage") fillPlanForm(selectedPlanDate);
  if (pageId === "calendarPage") renderCalendar();
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(error => {
      console.warn("Service worker registration failed:", error);
    });
  });
}

function bindEvents() {
  document.getElementById("resetTodayButton").addEventListener("click", resetToday);
  document.getElementById("refreshCheckinButton").addEventListener("click", renderCheckin);
  document.getElementById("toggleRestDayButton").addEventListener("click", toggleRestDay);
  document.getElementById("toggleGameDayButton").addEventListener("click", toggleGameDay);
  document.getElementById("previousMonthButton").addEventListener("click", () => {
    currentCalendarDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1);
    selectedCalendarDate = formatDateKey(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1));
    renderCalendar();
  });
  document.getElementById("nextMonthButton").addEventListener("click", () => {
    currentCalendarDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1);
    selectedCalendarDate = formatDateKey(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1));
    renderCalendar();
  });
  document.getElementById("reviewForm").addEventListener("submit", saveReview);
  document.getElementById("clearTodayReviewButton").addEventListener("click", clearTodayReview);
  document.getElementById("planForm").addEventListener("submit", savePlan);
  document.getElementById("clearTodayPlanButton").addEventListener("click", clearTodayPlan);
  document.getElementById("exportBackupButton").addEventListener("click", exportBackup);
  document.getElementById("importBackupButton").addEventListener("click", () => {
    document.getElementById("backupFileInput").click();
  });
  document.getElementById("backupFileInput").addEventListener("change", event => {
    importBackupFromFile(event.target.files[0]);
  });
  document.getElementById("clearAllDataButton").addEventListener("click", clearAllData);

  document.querySelectorAll(".nav-button").forEach(button => {
    button.addEventListener("click", () => switchPage(button.dataset.page));
  });
}

function init() {
  renderFieldGroups(reviewGroups);
  renderFieldGroups(planGroups);
  bindEvents();
  renderCheckin();
  fillReviewForm(getTodayKey());
  fillPlanForm(getTodayKey());
  registerServiceWorker();
}

init();
