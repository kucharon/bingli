const cases = [
  ["MR202405270101", "张某某", "皮肤科", "张三医生", "2024-05-27 14:30", "已采集待检验", "—", "—", "—", false, false],
  ["MR202405270100", "李某某", "肿瘤内科", "李四医生", "2024-05-27 14:15", "核验中", "82分", "甲", "3", true, true],
  ["MR202405270099", "王某某", "妇产科", "王五医生", "2024-05-27 13:50", "检验驳回", "58分", "丙", "9", true, true],
  ["MR202405270098", "赵某某", "神经外科", "周六医生", "2024-05-27 13:20", "待审批", "88分", "甲", "3", true, true],
  ["MR202405270097", "刘某某", "皮肤科", "吴七医生", "2024-05-27 12:45", "核验通过", "92分", "甲", "0", true, false],
  ["MR202405270096", "陈某某", "肿瘤内科", "郑八医生", "2024-05-27 11:30", "返修中", "55分", "丙", "12", true, true],
  ["MR202405270095", "孙某某", "妇产科", "冯九医生", "2024-05-27 10:25", "已回收", "76分", "乙", "4", true, false],
  ["MR202405270094", "周某某", "神经外科", "高十医生", "2024-05-27 09:40", "已入库", "85分", "乙", "2", true, false]
];

const qualityData = {
  "MR202405270101": {
    patient: "张某某", dept: "皮肤科", doctor: "张三医生",
    score: "—", grade: "—", hasReport: false,
    status: "已采集待检验", statusDetail: "待系统质控",
    template: "皮肤科质控模板", templateVersion: "V2.1.0",
    problemCount: 0, highRisk: 0, midRisk: 0, lowRisk: 0,
    problems: [],
    flow: [
      { icon: "⚙", title: "数据已采集", time: "2024-05-27 14:30:00", desc: "从HIS系统采集病历数据，等待系统质控" },
      { icon: "●", title: "待系统质控", time: "—", desc: "系统质控未开始，请等待" }
    ]
  },
  "MR202405270100": {
    patient: "李某某", dept: "肿瘤内科", doctor: "李四医生",
    score: "82", grade: "甲", hasReport: true,
    status: "核验中", statusDetail: "一级审批中",
    template: "肿瘤内科质控模板", templateVersion: "V2.3.0",
    problemCount: 3, highRisk: 0, midRisk: 2, lowRisk: 1,
    problems: [
      { desc: "主诉书写不规范", severity: "中危", cls: "orange", location: "现病史 第2行", deduct: "-3分", rule: "R-01-主诉规范性：主诉应使用规范医学术语，避免使用模糊描述。", reason: "现病史中描述胸闷伴活动后气促时间要素不完整，缺少具体持续时间。", suggest: "请补充明确症状持续时间和发作频率。", fixState: "未修改" },
      { desc: "辅助检查缺少结果", severity: "中危", cls: "orange", location: "辅助检查", deduct: "-3分", rule: "R-12-辅助检查完整性：辅助检查应包含完整的结果项。", reason: "辅助检查中缺少肌钙蛋白和心电图完整结果。", suggest: "请补充肌钙蛋白定量结果和心电图完整报告。", fixState: "未修改" },
      { desc: "时间要素缺失", severity: "低危", cls: "blue", location: "现病史", deduct: "-1分", rule: "R-05-时间要素：病历中相关时间节点应完整标注。", reason: "发病时间和就诊时间标注不完整。", suggest: "请补充具体发病时间和就诊时间节点。", fixState: "未修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 14:15:00", desc: "系统完成自动质控，评分 82 分，共发现 3 个问题" },
      { icon: "●", title: "医生查看", time: "2024-05-27 14:20:12", desc: "李四医生已打开并查看质控问题" },
      { icon: "✓", cls: "green", title: "一级审批通过", time: "2024-05-27 14:35:00", desc: "科室质控员审批通过，状态：核验中" },
      { icon: "◔", cls: "orange", title: "二级审批中", time: "2024-05-27 14:40:00", desc: "当前流转至档案室回收员（二级）审批" },
      { icon: "✓", cls: "muted", title: "四级审批", time: "待进行", desc: "等待档案室回收员（四级）最终审批" }
    ]
  },
  "MR202405270099": {
    patient: "王某某", dept: "妇产科", doctor: "王五医生",
    score: "58", grade: "丙", hasReport: true,
    status: "检验驳回", statusDetail: "四级审批驳回",
    template: "妇产科质控模板", templateVersion: "V2.0.0",
    problemCount: 9, highRisk: 3, midRisk: 4, lowRisk: 2,
    problems: [
      { desc: "主诉描述不完整", severity: "高危", cls: "red", location: "主诉", deduct: "-5分", rule: "R-01-主诉规范性", reason: "主诉缺少持续时间，仅有症状描述。", suggest: "补充完整主诉要素：症状+持续时间。", fixState: "未修改" },
      { desc: "现病史内容不规范", severity: "中危", cls: "orange", location: "现病史", deduct: "-3分", rule: "R-02-现病史规范", reason: "现病史未按时间顺序描述。", suggest: "按发病时间顺序重新组织现病史内容。", fixState: "未修改" },
      { desc: "诊断依据不足", severity: "高危", cls: "red", location: "诊断", deduct: "-5分", rule: "R-08-诊断依据", reason: "诊断结论与检查结果关联不足。", suggest: "补充诊断依据，明确检查结果与诊断的关联。", fixState: "未修改" },
      { desc: "治疗方案描述不清", severity: "高危", cls: "red", location: "治疗", deduct: "-5分", rule: "R-15-治疗方案", reason: "用药剂量及使用疗程未明确标注。", suggest: "完善用药剂量、频次和疗程说明。", fixState: "未修改" },
      { desc: "缺少术后随访计划", severity: "中危", cls: "orange", location: "随访", deduct: "-3分", rule: "R-18-随访计划", reason: "出院后随访计划缺失。", suggest: "补充出院后随访计划及复查项目。", fixState: "未修改" },
      { desc: "医保用药说明不足", severity: "中危", cls: "orange", location: "用药", deduct: "-3分", rule: "R-20-医保用药说明", reason: "未说明医保用药的合理性和报销依据。", suggest: "补充医保用药合理性说明及政策依据。", fixState: "未修改" },
      { desc: "体格检查记录不全", severity: "中危", cls: "orange", location: "体格检查", deduct: "-3分", rule: "R-10-体查完整性", reason: "部分系统体格检查未记录。", suggest: "补充缺失系统的体格检查记录。", fixState: "未修改" },
      { desc: "病程记录不完整", severity: "低危", cls: "blue", location: "病程", deduct: "-1分", rule: "R-14-病程记录", reason: "病程记录第3天缺失。", suggest: "补充第3天的病程记录。", fixState: "未修改" },
      { desc: "术语使用不规范", severity: "低危", cls: "blue", location: "各类描述", deduct: "-1分", rule: "R-03-术语规范", reason: "多处使用口语化描述。", suggest: "将口语化描述修改为规范医学术语。", fixState: "未修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 13:50:00", desc: "系统完成自动质控，评分 58 分，共发现 9 个问题" },
      { icon: "✓", cls: "green", title: "一级审批通过", time: "2024-05-27 14:05:00", desc: "科室质控员审批通过" },
      { icon: "✓", cls: "green", title: "二级审批通过", time: "2024-05-27 14:15:00", desc: "档案室回收员（二级）审批通过" },
      { icon: "↩", cls: "red", title: "四级审批驳回", time: "2024-05-27 14:25:00", desc: "档案室回收员（四级）驳回，意见：诊断依据仍需补充" },
      { icon: "◔", cls: "orange", title: "检验驳回", time: "2024-05-27 14:25:00", desc: "当前状态：检验驳回，等待医生返修" }
    ]
  },
  "MR202405270098": {
    patient: "赵某某", dept: "神经外科", doctor: "周六医生",
    score: "88", grade: "甲", hasReport: true,
    status: "待审批", statusDetail: "等待一级审批",
    template: "神经外科质控模板", templateVersion: "V3.1.0",
    problemCount: 3, highRisk: 0, midRisk: 1, lowRisk: 2,
    problems: [
      { desc: "病历内涵缺失", severity: "中危", cls: "orange", location: "体格检查 第2行", deduct: "-3分", rule: "R-09-病历内涵", reason: "神经系统专科检查记录不完整。", suggest: "补充完整的神经系统专科检查结果。", fixState: "未修改" },
      { desc: "病程记录不完整", severity: "低危", cls: "blue", location: "病程记录 第1天", deduct: "-2分", rule: "R-14-病程记录", reason: "术后第1天病程记录缺少生命体征。", suggest: "补充生命体征和神经系统评估。", fixState: "已修改" },
      { desc: "缺少必要医嘱", severity: "低危", cls: "blue", location: "医嘱内容", deduct: "-2分", rule: "R-17-医嘱完整", reason: "缺少术后护理级别医嘱。", suggest: "补充护理级别和饮食医嘱。", fixState: "未修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 13:20:00", desc: "系统完成自动质控，评分 88 分，共发现 3 个问题" },
      { icon: "●", title: "医生查看", time: "2024-05-27 13:25:00", desc: "周六医生已查看质控问题" },
      { icon: "◔", cls: "orange", title: "待一级审批", time: "2024-05-27 13:25:00", desc: "等待科室质控员进行一级审批" }
    ]
  },
  "MR202405270097": {
    patient: "刘某某", dept: "皮肤科", doctor: "吴七医生",
    score: "92", grade: "甲", hasReport: true,
    status: "核验通过", statusDetail: "全部审批完成",
    template: "皮肤科质控模板", templateVersion: "V2.1.0",
    problemCount: 0, highRisk: 0, midRisk: 0, lowRisk: 0,
    problems: [],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 12:45:00", desc: "系统完成自动质控，评分 92 分，未发现问题" },
      { icon: "✓", cls: "green", title: "一级审批通过", time: "2024-05-27 13:00:00", desc: "科室质控员审批通过" },
      { icon: "✓", cls: "green", title: "二级审批通过", time: "2024-05-27 13:20:00", desc: "档案室回收员（二级）审批通过" },
      { icon: "✓", cls: "green", title: "四级审批通过", time: "2024-05-27 13:40:00", desc: "档案室回收员（四级）审批通过，核验通过" }
    ]
  },
  "MR202405270096": {
    patient: "陈某某", dept: "肿瘤内科", doctor: "郑八医生",
    score: "55", grade: "丙", hasReport: true,
    status: "返修中", statusDetail: "医生修改中",
    template: "肿瘤内科质控模板", templateVersion: "V2.3.0",
    problemCount: 12, highRisk: 4, midRisk: 5, lowRisk: 3,
    problems: [
      { desc: "诊断依据严重不足", severity: "高危", cls: "red", location: "诊断", deduct: "-8分", rule: "R-08-诊断依据", reason: "诊断与检查结果严重不符。", suggest: "重新审核诊断依据，补充必要检查。", fixState: "已修改" },
      { desc: "治疗方案严重不当", severity: "高危", cls: "red", location: "治疗", deduct: "-8分", rule: "R-15-治疗方案", reason: "化疗方案与指南推荐不一致。", suggest: "参考最新NCCN指南调整方案。", fixState: "已修改" },
      { desc: "医保用药违规使用", severity: "高危", cls: "red", location: "用药", deduct: "-8分", rule: "R-20-医保用药", reason: "超出医保限制范围的用药。", suggest: "调整用药方案或补充超范围使用依据。", fixState: "未修改" },
      { desc: "现病史结构混乱", severity: "高危", cls: "red", location: "现病史", deduct: "-5分", rule: "R-02-现病史", reason: "现病史时间线混乱，关键信息缺失。", suggest: "按时间顺序重新编写现病史。", fixState: "已修改" },
      { desc: "辅助检查不完整", severity: "中危", cls: "orange", location: "辅助检查", deduct: "-3分", rule: "R-12-辅助检查", reason: "缺少病理报告和影像学报告。", suggest: "补充病理和影像学检查结果。", fixState: "未修改" },
      { desc: "知情同意书缺失", severity: "中危", cls: "orange", location: "文书", deduct: "-3分", rule: "R-22-知情同意", reason: "化疗知情同意书未归档。", suggest: "归档化疗知情同意书。", fixState: "已修改" },
      { desc: "护理记录不全", severity: "中危", cls: "orange", location: "护理", deduct: "-3分", rule: "R-24-护理记录", reason: "化疗期间护理记录缺失2天。", suggest: "补充化疗期间的护理记录。", fixState: "未修改" },
      { desc: "疼痛评估缺失", severity: "中危", cls: "orange", location: "病程", deduct: "-3分", rule: "R-27-疼痛评估", reason: "疼痛评估记录不完整。", suggest: "每日补充疼痛评分和干预措施。", fixState: "已修改" },
      { desc: "出院小结不规范", severity: "中危", cls: "orange", location: "出院", deduct: "-3分", rule: "R-30-出院小结", reason: "出院小结缺少后续治疗建议。", suggest: "补充出院后治疗建议和复诊安排。", fixState: "未修改" },
      { desc: "手术记录不详细", severity: "低危", cls: "blue", location: "手术", deduct: "-1分", rule: "R-33-手术记录", reason: "手术细节描述不够详细。", suggest: "补充手术具体过程和出血量。", fixState: "未修改" },
      { desc: "异常检查结果未标注", severity: "低危", cls: "blue", location: "辅助检查", deduct: "-1分", rule: "R-35-异常标注", reason: "异常指标未醒目标注。", suggest: "对异常指标进行醒目标注和说明。", fixState: "未修改" },
      { desc: "过敏史记录不全", severity: "低危", cls: "blue", location: "基本信息", deduct: "-1分", rule: "R-38-过敏史", reason: "过敏史记录缺少具体药物名称。", suggest: "补充完整过敏药物名称和反应类型。", fixState: "已修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 11:30:00", desc: "系统完成自动质控，评分 55 分，共发现 12 个问题" },
      { icon: "●", title: "医生查看", time: "2024-05-27 11:35:00", desc: "郑八医生已查看质控问题" },
      { icon: "↩", cls: "red", title: "四级审批驳回", time: "2024-05-27 12:00:00", desc: "四级审批不通过，状态：检验驳回" },
      { icon: "◦", cls: "orange", title: "返修中", time: "2024-05-27 12:05:00", desc: "医生正在修改病历，当前状态：返修中" }
    ]
  },
  "MR202405270095": {
    patient: "孙某某", dept: "妇产科", doctor: "冯九医生",
    score: "76", grade: "乙", hasReport: true,
    status: "已回收", statusDetail: "已回收，待入库",
    template: "妇产科质控模板", templateVersion: "V2.0.0",
    problemCount: 4, highRisk: 1, midRisk: 2, lowRisk: 1,
    problems: [
      { desc: "术前讨论记录缺失", severity: "高危", cls: "red", location: "手术前", deduct: "-5分", rule: "R-40-术前讨论", reason: "术前讨论记录未归档。", suggest: "补充术前讨论记录和手术风险评估。", fixState: "已修改" },
      { desc: "病历书写不规范", severity: "中危", cls: "orange", location: "病历", deduct: "-3分", rule: "R-01-规范性", reason: "病历中存在大量不规范缩写。", suggest: "将不规范缩写替换为全称。", fixState: "已修改" },
      { desc: "术中记录不完整", severity: "中危", cls: "orange", location: "手术", deduct: "-3分", rule: "R-33-手术记录", reason: "术中生命体征记录不全。", suggest: "补充术中生命体征和输血记录。", fixState: "已修改" },
      { desc: "会诊意见记录不规范", severity: "低危", cls: "blue", location: "会诊", deduct: "-2分", rule: "R-42-会诊记录", reason: "会诊意见缺少签名和日期。", suggest: "补充会诊医生签名和日期。", fixState: "已修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 10:25:00", desc: "系统完成自动质控，评分 76 分，共发现 4 个问题" },
      { icon: "✓", cls: "green", title: "一级审批通过", time: "2024-05-27 10:50:00", desc: "科室质控员审批通过" },
      { icon: "✓", cls: "green", title: "二级审批通过", time: "2024-05-27 11:10:00", desc: "档案室回收员（二级）审批通过" },
      { icon: "✓", cls: "green", title: "四级审批通过", time: "2024-05-27 11:30:00", desc: "档案室回收员（四级）审批通过" },
      { icon: "⬡", cls: "green", title: "病历已回收", time: "2024-05-27 11:45:00", desc: "档案室已回收病历，状态：已回收" }
    ]
  },
  "MR202405270094": {
    patient: "周某某", dept: "神经外科", doctor: "高十医生",
    score: "85", grade: "乙", hasReport: true,
    status: "已入库", statusDetail: "归档存档完成",
    template: "神经外科质控模板", templateVersion: "V3.1.0",
    problemCount: 2, highRisk: 0, midRisk: 0, lowRisk: 2,
    problems: [
      { desc: "术后复查项不全", severity: "低危", cls: "blue", location: "术后", deduct: "-1分", rule: "R-45-术后复查", reason: "术后未安排头颅CT复查。", suggest: "补充术后头颅CT复查医嘱。", fixState: "已修改" },
      { desc: "康复指导不完整", severity: "低危", cls: "blue", location: "出院", deduct: "-1分", rule: "R-47-康复指导", reason: "缺少神经功能康复指导。", suggest: "补充神经功能康复训练指导方案。", fixState: "已修改" }
    ],
    flow: [
      { icon: "⚙", title: "系统自动质控", time: "2024-05-27 09:40:00", desc: "系统完成自动质控，评分 85 分，共发现 2 个问题" },
      { icon: "✓", cls: "green", title: "一级审批通过", time: "2024-05-27 10:00:00", desc: "科室质控员审批通过" },
      { icon: "✓", cls: "green", title: "二级审批通过", time: "2024-05-27 10:20:00", desc: "档案室回收员（二级）审批通过" },
      { icon: "✓", cls: "green", title: "四级审批通过", time: "2024-05-27 10:40:00", desc: "档案室回收员（四级）审批通过" },
      { icon: "⬡", cls: "green", title: "病历回收", time: "2024-05-27 10:50:00", desc: "病历已回收" },
      { icon: "⏹", cls: "muted", title: "病历入库", time: "2024-05-27 11:00:00", desc: "病历已入库归档，状态：已入库" }
    ]
  }
};

window.currentCaseId = "MR202405270100";

const toast = document.querySelector("#toast");
const caseRows = document.querySelector("#caseRows");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message || "操作成功";
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function statusTag(status) {
  const clsMap = {
    "已采集待检验": "blue",
    "核验中": "orange",
    "检验驳回": "red",
    "待审批": "purple",
    "核验通过": "green",
    "已回收": "blue",
    "已入库": "green",
    "返修中": "purple"
  };
  const cls = clsMap[status] || "blue";
  return `<span class="tag ${cls}">${status}</span>`;
}

function scoreClass(score) {
  if (score === "—") return "";
  const value = Number.parseInt(score, 10);
  return value < 80 ? "case-score-red" : "case-score-blue";
}

function caseActions(caseId, hasReport, hasApproval) {
  const empty = `<span style="color:#9ba9ba">—</span>`;
  const report = hasReport ? `<span class="case-action-sep">|</span><button class="case-action-link" data-toast="已打开质控报告">质控报告</button>` : `<span class="case-action-sep">|</span>${empty}`;
  const approval = hasApproval ? `<span class="case-action-sep">|</span><a href="approval.html" class="case-action-link" data-case-id="${caseId}">提交审批</a>` : `<span class="case-action-sep">|</span>${empty}`;
  return `<a href="quality.html" class="case-action-link" data-case-id="${caseId}">查看</a>${report}${approval}`;
}

function getCaseFilters() {
  return {
    keyword: document.querySelector("#caseSearch")?.value || "",
    dept: document.querySelector("#caseDeptFilter")?.value || "",
    status: document.querySelector("#caseStatusFilter")?.value || "",
    grade: document.querySelector("#caseGradeFilter")?.value || ""
  };
}

function renderCases(filters = getCaseFilters()) {
  if (typeof filters === "string") filters = { keyword: filters };
  const key = (filters.keyword || "").trim();
  const rows = cases
    .filter((item) => {
      const matchKeyword = !key || item.join("").includes(key);
      const matchDept = !filters.dept || item[2] === filters.dept;
      const matchStatus = !filters.status || item[5] === filters.status;
      const matchGrade = !filters.grade || item[7] === filters.grade;
      return matchKeyword && matchDept && matchStatus && matchGrade;
    })
    .map((item) => `
      <tr>
        <td><input type="checkbox"></td>
        <td>${item[0]}</td><td>${item[1]}</td><td>${item[2]}</td><td>${item[3]}</td>
        <td>${item[4]}</td><td>${statusTag(item[5])}</td><td class="${scoreClass(item[6])}">${item[6]}</td>
        <td>${item[7]}</td><td class="case-issue-num">${item[8]}</td><td>${caseActions(item[0], item[9], item[10])}</td>
      </tr>
    `).join("");
  if (caseRows) caseRows.innerHTML = rows || `<tr><td colspan="11">暂无匹配数据</td></tr>`;
  enhanceInteractivity();
}

const interactiveCardSelector = [
  ".card",
  ".case-card",
  ".quality-card",
  ".rule-card-panel",
  ".template-summary-card",
  ".template-list-item",
  ".insurance-stat",
  ".bi-kpi",
  ".task-item",
  ".rank-row",
  ".case-step",
  ".quality-metric",
  ".quality-issue-item",
  ".flow-step",
  ".flow-record-step",
  ".history-step",
  ".bi-risk-item",
  ".funnel-row",
  ".legend-row"
].join(",");

function cleanText(text = "") {
  return text.replace(/\s+/g, " ").trim();
}

function labelForElement(el) {
  const target = el.querySelector?.(".card-title, .case-card-head, .quality-card-head, .rule-panel-head, h1, h2, h3, strong, td:nth-child(2), span");
  return cleanText(target?.textContent || el.textContent || "当前内容").slice(0, 24);
}

function markSelected(el, selector = null) {
  const group = el.parentElement;
  if (group && selector) group.querySelectorAll(selector).forEach((item) => item.classList.remove("is-selected", "active", "selected"));
  el.classList.add("is-selected");
}

function enhanceInteractivity() {
  document.querySelectorAll(interactiveCardSelector).forEach((el) => {
    el.classList.add("interactive-card");
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
  });
}

function setButtonActive(button) {
  const group = button.closest(".segment-nav, .record-toolbar, .quick-opinions, .rule-pages, .case-pager, .card-title span");
  if (!group) return;
  group.querySelectorAll("button, .rule-page-box, .pager-box, .tag").forEach((item) => item.classList.remove("active", "is-selected"));
  button.classList.add("active");
}

function simulateQcUpload() {
  const dropzone = document.querySelector(".qc-dropzone");
  const template = document.querySelector(".qc-template select")?.value || "当前模板";
  dropzone?.classList.add("is-selected");
  showToast(`已选择病历，待使用「${template}」质控`);
}

function simulateQcSubmit() {
  const pending = document.querySelector(".qc-status.pending");
  if (pending) {
    pending.classList.remove("pending");
    pending.classList.add("current");
    pending.textContent = "正在质控";
  }
  showToast("质控任务已提交，进度已更新");
}

function handleButtonEffect(button) {
  setButtonActive(button);
  const text = cleanText(button.textContent);
  const row = button.closest("tr");
  if (row) markSelected(row, "tr");
  if (text.includes("选择病历")) {
    simulateQcUpload();
    return true;
  }
  if (text.includes("提交质控")) {
    simulateQcSubmit();
    return true;
  }
  return false;
}

function renderQualityView() {
  const caseId = window.currentCaseId || "MR202405270100";
  const d = qualityData[caseId];
  if (!d) return;
  const clsScore = d.score === "—" ? "var(--muted)" : "var(--blue)";
  const clsGrade = d.grade === "甲" ? "var(--green)" : d.grade === "乙" ? "var(--orange)" : "var(--red)";
  const clsStatus = d.status === "核验通过" || d.status === "已回收" || d.status === "已入库" ? "var(--green)" : d.status === "检验驳回" || d.status === "返修中" ? "var(--red)" : "var(--orange)";

  const meta = document.querySelector("#qualityMeta");
  if (meta) meta.innerHTML = `<span>病例 ${caseId}</span><span>${d.patient}</span><span>${d.dept}</span><span>责任医生：${d.doctor}</span>`;

  const overview = document.querySelector("#qualityOverview");
  if (overview) overview.innerHTML = `
    <div class="quality-metric"><span>系统评分</span><strong style="color:${clsScore}">${d.score} <small>分</small></strong><small>满分 100 分</small></div>
    <div class="quality-metric"><span>等级</span><strong style="color:${clsGrade}">${d.grade}</strong><small>${d.grade === "甲" ? "良好" : d.grade === "乙" ? "一般" : "较差"}</small></div>
    <div class="quality-metric"><span>问题总数</span><strong>${d.problemCount} <small>个</small></strong><small>${d.highRisk ? `高危 ${d.highRisk} 个 / ` : ""}中危 ${d.midRisk} 个 / 低危 ${d.lowRisk} 个</small></div>
    <div class="quality-metric"><span>严重问题</span><strong style="color:${d.highRisk ? '#ff1f3d' : 'var(--green)'}">${d.highRisk} <small>个</small></strong><small>${d.highRisk ? "有高危问题需优先处理" : "无高危问题"}</small></div>
    <div class="quality-metric"><span>当前状态</span><strong style="color:${clsStatus}">${d.status}</strong><small>${d.statusDetail}</small></div>
    <div class="quality-metric"><span>规则模板</span><strong style="font-size:18px">${d.template}</strong><small>版本：${d.templateVersion}</small></div>`;

  const issueHead = document.querySelector("#qualityIssueHead");
  if (issueHead) issueHead.innerHTML = `系统质控问题清单（共 ${d.problemCount} 个） <select class="issue-filter"><option>全部</option><option>高危</option><option>中危</option><option>低危</option></select>`;

  const issueList = document.querySelector("#qualityIssueList");
  if (issueList) {
    if (d.problems.length === 0) {
      issueList.innerHTML = `<div style="padding:28px;text-align:center;color:var(--muted);font-size:14px">✓ 该系统质控未发现任何问题，病历质量良好</div>`;
    } else {
      issueList.innerHTML = d.problems.map((p, i) =>
        `<div class="quality-issue-item ${i === 0 ? "active" : ""}"><div><div class="issue-title"><b>${i + 1}. ${p.desc}</b><span class="severity ${p.cls}">${p.severity}</span></div><small>位置：${p.location}</small></div><span class="deduct">${p.deduct}</span><span class="fix-state ${p.fixState === '已修改' ? 'done' : p.fixState === '已忽略' ? 'ignored' : ''}">${p.fixState}</span></div>`
      ).join("");
    }
  }

  const editor = document.querySelector("#qualityEditor");
  if (editor && d.problems.length > 0) {
    const p = d.problems[0];
    editor.innerHTML = `
      <div class="quality-card-head">问题详情与整改 <span style="color:#63728a;font-size:13px">问题 1 / ${d.problemCount}　‹　›</span></div>
      <div class="editor-body">
        <div class="editor-summary">
          <div class="summary-cell"><span>问题类型</span><b>${p.desc.substring(0, 6)}</b></div>
          <div class="summary-cell"><span>严重程度</span><b><span class="severity ${p.cls}">${p.severity}</span></b></div>
          <div class="summary-cell"><span>扣分值</span><b>${p.deduct}</b></div>
        </div>
        <div class="editor-row"><b>触发规则</b><span>${p.rule}</span></div>
        <div class="editor-row"><b>问题原因</b><span>${p.reason}</span></div>
        <div class="editor-row"><b>整改建议</b><span>${p.suggest}</span></div>
        <div class="editor-row"><b>规则权重</b><span>权重：10 分　　适用范围：${d.template}</span></div>
        <div class="rectify-block">
          <b class="rectify-label">整改说明 <span>选填，至少 5 字</span></b>
          <textarea class="rectify-textarea">${p.fixState === "已修改" ? "已按照建议完成修改。" : ""}</textarea>
          <div class="editor-count">0/500</div>
        </div>
        <div class="editor-actions">
          <button class="quality-btn primary" data-toast="已标记为已修改">标记已修改</button>
          <button class="quality-btn" data-toast="已忽略并记录说明">忽略并说明</button>
        </div>
      </div>`;
  } else if (editor) {
    editor.innerHTML = `<div class="quality-card-head">问题详情与整改</div><div class="editor-body" style="padding:24px;text-align:center;color:var(--muted)">该病历无质控问题，无需整改</div>`;
  }

  const flowRecord = document.querySelector("#qualityFlowRecord");
  if (flowRecord) {
    flowRecord.innerHTML = d.flow.map((f) =>
      `<div class="flow-record-step ${f.cls || ""}"><div class="flow-record-icon" ${f.cls ? `style="background:rgba(${f.cls === "green" ? "32,201,151,.14" : f.cls === "red" ? "255,77,106,.14" : f.cls === "orange" ? "255,159,46,.16" : "241,244,249,.8"};color:var(--${f.cls})"` : ""}>${f.icon}</div><div><strong>${f.title}</strong><span>${f.time}</span><span>${f.desc}</span></div></div>`
    ).join("");
  }
}

// 事件监听
document.body.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  const action = event.target.closest("[data-toast]");
  const caseEl = event.target.closest("[data-case-id]");
  
  if (caseEl) {
    window.currentCaseId = caseEl.dataset.caseId;
  }
  
  if (button) {
    const handled = handleButtonEffect(button);
    
    if (button.classList.contains("quality-list-action") && caseEl) {
      window.currentCaseId = caseEl.dataset.caseId;
      renderQualityView();
    }
    
    if (action) {
      if (!handled) showToast(action.dataset.toast);
      return;
    }
    
    if (!handled) showToast(`${cleanText(button.textContent) || "按钮"} 已触发`);
    return;
  }

  if (event.target.closest("input, select, textarea, a, label")) return;

  const row = event.target.closest("tbody tr");
  if (row) {
    markSelected(row, "tr");
    const checkbox = row.querySelector('input[type="checkbox"]');
    if (checkbox) checkbox.checked = true;
    showToast(`已选择 ${labelForElement(row)}`);
    return;
  }

  const card = event.target.closest(interactiveCardSelector);
  if (card) {
    markSelected(card, interactiveCardSelector);
    showToast(`已选中 ${labelForElement(card)}`);
  }
});

document.body.addEventListener("change", (event) => {
  const control = event.target;
  if (control.matches('input[type="checkbox"]')) {
    const table = control.closest("table");
    const row = control.closest("tr");
    if (table && !row) {
      table.querySelectorAll('tbody input[type="checkbox"]').forEach((checkbox) => {
        checkbox.checked = control.checked;
        checkbox.closest("tr")?.classList.toggle("is-selected", control.checked);
      });
      showToast(control.checked ? "已全选当前列表" : "已取消全选");
      return;
    }
    row?.classList.toggle("is-selected", control.checked);
    showToast(control.checked ? "已选中当前行" : "已取消选中当前行");
    return;
  }

  if (control.matches("select, input")) {
    const value = cleanText(control.value || control.selectedOptions?.[0]?.textContent || "");
    showToast(value ? `已切换为：${value}` : "筛选条件已更新");
  }
});

document.body.addEventListener("keydown", (event) => {
  if ((event.key !== "Enter" && event.key !== " ") || !event.target.matches(".interactive-card")) return;
  event.preventDefault();
  event.target.click();
});

// 病例筛选
const caseSearch = document.querySelector("#caseSearch");
const caseFilterControls = document.querySelectorAll("#caseSearch, #caseDeptFilter, #caseStatusFilter, #caseGradeFilter");
caseFilterControls.forEach((control) => {
  control?.addEventListener(control === caseSearch ? "input" : "change", () => renderCases());
});

document.querySelector("#caseFilterApply")?.addEventListener("click", () => renderCases());
document.querySelector("#caseFilterReset")?.addEventListener("click", () => {
  caseFilterControls.forEach((control) => { if(control) control.value = ""; });
  renderCases();
});

// 审批级别切换
document.querySelector("#approvalLevelTabs")?.addEventListener("click", (event) => {
  const tab = event.target.closest(".approval-level-tab");
  if (!tab) return;
  document.querySelectorAll(".approval-level-tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const level = tab.dataset.level;
  showToast(`已切换到${level === '1' ? '一级' : level === '2' ? '二级' : '四级'}审批视图`);
});

// 初始化
renderCases();
renderQualityView();
enhanceInteractivity();
