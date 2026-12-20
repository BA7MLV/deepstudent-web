import{J as e,d as t,C as o}from"./app-main-RbDaZ6G9.js";import{c as r,a as n}from"./scene-BLgWRl6g.js";let s=t.find(e=>"demo-spaced-repetition"===e.meta.id)?.followUp??[],a=e=>s.filter(t=>t.type===e),i=e("调研 · 间隔重复怎样安排复习","Research · Scheduling spaced repetition"),c=e("用调研模式帮我调研间隔重复：记忆模型和复习调度各有哪些代表性研究，开源实现做到了什么程度，结合我的复习习惯给出建议，最后把报告存进笔记。","Research spaced repetition. Compare memory models and scheduling methods, check the open-source implementations and use my review history to suggest a plan. Save the report in my notes."),d=[e("回顾学习档案与复习偏好","Read the study profile and review preferences"),e("联网检索开源实现与文档","Find open-source projects and their documentation"),e("检索学术论文：记忆模型与调度","Look up papers on memory models and scheduling"),e("对照本地复习记录","Compare the findings with local review history"),e("撰写调研报告并存入笔记","Write the report and save it in Notes")],l=(t,o)=>({success:!0,todoListId:"todo_demo_research",title:e("间隔重复调研","Spaced repetition research"),progress:`${t}/${d.length} completed`,completedCount:t,totalCount:d.length,isAllDone:t===d.length,continue_execution:t<d.length,currentRunning:t<d.length?`todo_research_${t+1}`:null,steps:d.map((e,o)=>({id:`todo_research_${o+1}`,description:e,status:o<t?"completed":o===t?"in_progress":"pending",createdAt:17887392e5})),message:o}),p=e(`# 调研报告 \xb7 间隔重复：从记忆模型到复习安排

## 调研概述
围绕「怎样估计遗忘」与「何时安排复习」两个问题，查阅开源实现、学术论文与本人近一个月的复习记录。

## 主要发现
1. **记忆模型**：HLR（ACL 2016）用学习行为特征预测记忆半衰期，把回忆概率建模为随时间衰减的函数。
2. **复习调度**：PNAS 2019 把复习安排写成随机最优控制问题，在回忆率与复习量之间求平衡。
3. **开源实现**：FSRS 提供记忆状态更新、参数训练与调度代码，已有 Rust 实现。

## 详细分析
- 本人近四周平均每天复习 82 分钟，新卡偏多的日子到期卡积压明显。
- 「先默写、再核对」的习惯与主动回忆的研究结论一致，可保留。

## 结论与建议
- 每天 90 分钟按「到期卡 60 分钟 + 新卡 20 分钟 + 错题 10 分钟」分配；
- 新卡上限随到期卡数量浮动，连续两天超时则减半；
- 每两周用复习记录重新训练一次调度参数。

## 参考来源
- open-spaced-repetition/fsrs4anki、fsrs-rs（GitHub）
- Settles & Meeder, A Trainable Spaced Repetition Model for Language Learning, ACL 2016
- Tabibian et al., Enhancing Human Learning via Spaced Repetition Optimization, PNAS 2019`,`# Spaced repetition and review schedules

## Research question
How can we estimate recall and choose a review date? This report compares published research, open-source schedulers and a month of review history.

## Findings
1. **Memory models** Half-life regression uses learning history to predict how long a memory is likely to last.
2. **Scheduling** A 2019 PNAS paper balances recall against the cost of practice using optimal control.
3. **Implementation** FSRS provides memory updates, parameter fitting and scheduling in open-source software.

## Your review history
You spent an average of 82 minutes a day reviewing. Adding many new cards often left a backlog the next day.

## Plan
Use 60 minutes for due cards, 20 for new material and 10 for mistakes. Reduce new cards when the queue grows. Recall each answer before checking it.

## Sources
- open-spaced-repetition/fsrs4anki and fsrs-rs on GitHub
- Settles & Meeder, A Trainable Spaced Repetition Model for Language Learning, ACL 2016
- Tabibian et al., Enhancing Human Learning via Spaced Repetition Optimization, PNAS 2019`),m=[{type:"thinking",status:"success",streaming:!0,content:e("这是一次调研任务：先读学习档案确认可用时间和复习习惯，再拆成清单逐项执行。网络搜索找开源实现，学术搜索找记忆模型与调度的代表性论文，本地知识库对照实际复习记录，最后把结论写成固定结构的报告存进笔记。","The report will compare research and open-source schedulers with your own study history.")},...a("memory"),{type:"tool_call",status:"success",toolName:"builtin-todo_init",dwellMs:500,toolInput:{title:e("间隔重复调研","Spaced repetition research"),steps:d},toolOutput:l(1,e("已拆成 5 个步骤，按顺序执行。","The research plan has five steps."))},...a("web_search"),...a("academic_search"),{type:"rag",status:"success",dwellMs:700,toolName:"unified_search",toolInput:{query:e("复习时长 到期卡 新卡 记录","Review time, due cards and new cards")},toolOutput:{query:e("复习时长 到期卡 新卡 记录","Review time, due cards and new cards"),totalResults:2,durationMs:640,sources:[{title:e("九月复习记录.md","September review log.md"),url:e("/笔记/九月复习记录.md","/Notes/September review log.md"),snippet:e("……近四周平均每天复习 82 分钟；新卡超过 30 张的三天，第二天到期卡积压到 140 张以上……","Daily review averaged 82 minutes over four weeks. After adding over 30 new cards, more than 140 cards were due the next day."),score:.88,metadata:{sourceId:"note_demo_review_log",resourceId:"note_demo_review_log",resourceType:"note"}},{title:e("考研复习计划（下半年）.md","Exam study plan.md"),url:e("/笔记/考研复习计划（下半年）.md","/Notes/Exam study plan.md"),snippet:e("……每天固定 90 分钟复习时段，高数错题与英语单词卡交替进行……","Set aside 90 minutes each day, alternating calculus problems and vocabulary cards."),score:.81,metadata:{sourceId:"note_demo_plan",resourceId:"note_demo_plan",resourceType:"note"}}]}},{type:"tool_call",status:"success",toolName:"builtin-note_create",dwellMs:600,toolInput:{title:e("调研报告 · 间隔重复：从记忆模型到复习安排","Research report · Spaced repetition and review schedules"),content:p,folder_id:"fld_demo_research"},toolOutput:{success:!0,note_id:"note_demo_srs_report",title:e("调研报告 · 间隔重复：从记忆模型到复习安排","Research report · Spaced repetition and review schedules"),content:p,wordCount:p.length}},{type:"tool_call",status:"success",toolName:"builtin-todo_update",dwellMs:300,toolInput:{todoListId:"todo_demo_research",completed:d.map((e,t)=>`todo_research_${t+1}`)},toolOutput:l(d.length,e("所有任务已完成。","All tasks complete."))},{type:"content",status:"success",streaming:!0,content:e(`调研完成，报告已存进笔记「调研报告 \xb7 间隔重复：从记忆模型到复习安排」。要点如下：

**记忆模型**：HLR 用学习行为特征预测记忆半衰期，把「多久会忘」变成可以估计的量。[搜索-3]

**复习调度**：PNAS 2019 把复习安排写成随机最优控制问题，在回忆率和复习量之间找平衡。[搜索-4] FSRS 把这类思路做成了可训练的开源调度器。[搜索-1] [搜索-2]

**结合你的情况**：档案里每天留了 90 分钟 [记忆-1]，而近四周实际平均 82 分钟，新卡多的日子第二天会积压。[知识库-1] 建议按「到期卡 60 + 新卡 20 + 错题 10 分钟」分配，新卡上限随到期卡浮动；你习惯先默写再核对 [记忆-2]，这和主动回忆的研究结论一致，保留即可。`,`I saved **Spaced repetition and review schedules** in Notes.

**Memory models** Half-life regression estimates how long you will remember an item using your practice history. [Search-3]

**Scheduling** Research on optimal control balances recall against the number of reviews. [Search-4] The open-source FSRS scheduler can fit its parameters to your review history. [Search-1] [Search-2]

**Your plan** You set aside 90 minutes a day [Memory-1] and averaged 82 minutes over four weeks. New cards sometimes left a backlog the next morning. [Knowledge-1] Try 60 minutes for due cards, 20 for new ones and 10 for mistakes. Keep recalling each answer before you check it. [Memory-2]`)}],u=[{keywords:["记住","记一下","remember"],reply:t=>{let o=t.replace(/^\s*(请)?(帮我)?(记住|记一下|remember)[:：,，\s]*/i,"").trim()||t.trim();return[{type:"tool_call",status:"success",toolName:"builtin-memory_write_smart",dwellMs:500,toolInput:{content:o,category:"preference"},toolOutput:{success:!0,action:"create",note_id:"note_demo_memory_new",title:o.slice(0,24)}},{type:"content",status:"success",streaming:!0,content:e(`好的，已记下：「${o}」。之后的对话会自动检索到这条记忆，相关的回答上方会出现「用户记忆」块。

在桌面版里，所有记忆都以笔记形式存放在资源库的「AI 记忆」中，可以查看、编辑、删除或导出；不想被记住的内容，也可以在「设置 → 记忆」里关掉自动提取。`,`I saved “${o}” for this demo. In the desktop app, open AI memory in your library to view or edit saved preferences.`)}]}},{keywords:["记忆","偏好","画像"],reply:[{type:"memory",status:"success",dwellMs:400,toolOutput:{sources:[{title:e("学习档案","Study profile"),snippet:e("每天计划安排 90 分钟复习。","I plan to review for 90 minutes each day."),metadata:{note_id:"note_demo_profile"}},{title:e("复习偏好","Review preferences"),snippet:e("喜欢先合上材料写出答案，再核对原文和推导过程。","I prefer to write an answer from memory before checking the original text and derivation."),metadata:{note_id:"note_demo_preference"}}]}},{type:"content",status:"success",streaming:!0,content:e("目前关于你的记忆有两条：每天安排 90 分钟复习 [记忆-1]，以及习惯先默写、再核对原文 [记忆-2]。点上面「记忆搜索」展开，可以打开对应的记忆条目。\n\n想补充新的信息，直接说「记住：……」即可。","You plan to review for 90 minutes per day [Memory-1] and prefer writing from memory before checking your notes [Memory-2]. Open the memory results to inspect each item.")}]},{keywords:["fsrs","sm-2","sm2","算法","区别"],reply:[{type:"content",status:"success",streaming:!0,content:e("**SM-2** 用一个「难度系数」乘上上一次间隔得到下一次间隔，规则简单、参数固定。\n\n**FSRS** 为每张卡维护「稳定性、难度、可提取性」三个记忆状态，用复习记录训练参数，再按目标回忆率反推下一次复习时间。[搜索-1]\n\n直观差别：SM-2 对所有人用同一套规则，FSRS 会根据你自己的遗忘曲线调整，所以同样的目标回忆率下通常能少复习一些。","**SM-2** uses an ease factor to multiply the previous review interval.\n\n**FSRS** tracks stability, difficulty and retrievability. It can fit parameters to your review history and schedule the next review based on your target retention. [Search-1]")}]}],h=[{type:"content",status:"success",streaming:!0,content:e("这段演示里的调研结果来自预设材料：可以展开上面的搜索块核对来源、看任务清单的进度，或者试试「记住：我每天复习 90 分钟」，看 AI 怎样写入记忆。\n\n在 Deep Student 桌面版里配置搜索引擎和模型后，输入 `/research-mode` 加上你的主题，就能让 AI 真正联网完成调研。","Explore the sample sources or try “Remember that I study for 90 minutes a day”. In the desktop app, connect a model and a search engine to research your own topic.")}],y={note_demo_srs_report:{title:e("调研报告 · 间隔重复：从记忆模型到复习安排","Research report · Spaced repetition and review schedules"),folder:e("笔记 / 调研","Notes / Research"),content:p},note_demo_profile:{title:e("学习档案","Study profile"),folder:e("AI 记忆 / 通用","AI memory / General"),content:e("- 考研备考中，目标院校计算机专业\n- 每天计划安排 **90 分钟**复习，固定在晚上\n- 薄弱科目：高等数学（积分换元、中值定理）","- Preparing for a computer science entrance exam\n- **90 minutes** of review every evening\n- Focus on integration by substitution and the mean value theorem")},note_demo_preference:{title:e("复习偏好","Review preferences"),folder:e("AI 记忆 / 偏好","AI memory / Preferences"),content:e("- 喜欢先合上材料写出答案，再核对原文和推导过程\n- 卡片背面要保留推导要点，不只写结论","- Recall answers before checking the text.\n- Keep the key steps of a derivation on the back of each card.")},note_demo_review_log:{title:e("九月复习记录","September review log"),folder:e("笔记 / 学习记录","Notes / Study logs"),content:e("| 周次 | 日均复习 | 新卡 | 到期卡峰值 |\n|---|---|---|---|\n| 第 1 周 | 78 分钟 | 22 | 96 |\n| 第 2 周 | 85 分钟 | 31 | 142 |\n| 第 3 周 | 80 分钟 | 18 | 88 |\n| 第 4 周 | 84 分钟 | 33 | 151 |\n\n新卡超过 30 张的那几天，第二天到期卡明显积压。","| Week | Minutes per day | New cards | Peak due |\n|---|---|---|---|\n| 1 | 78 | 22 | 96 |\n| 2 | 85 | 31 | 142 |\n| 3 | 80 | 18 | 88 |\n| 4 | 84 | 33 | 151 |\n\nAdding over 30 new cards often increased the backlog the next day.")},note_demo_plan:{title:e("考研复习计划（下半年）","Exam study plan"),folder:e("笔记 / 计划","Notes / Plans"),content:e("- 每天固定 90 分钟复习时段\n- 高数错题与英语单词卡交替进行\n- 每周日晚回顾一周的错题本","- Review for 90 minutes each day.\n- Alternate calculus problems and vocabulary cards.\n- Revisit mistakes every Sunday evening.")}},f=r({title:e("深度调研与智能记忆","Research and long-term memory"),sessionId:"demo-research-mode",custom:{title:i,description:e("用户记忆 + 网络 / 学术 / 知识库检索，调研报告写入笔记","Use memory, web, academic and library sources to draft a research note."),prompt:c,reply:m},replies:u,fallback:h,namespaces:o,notes:y,async arrange(e){let t=()=>[...e.querySelectorAll('button, [role="button"]')];t().find(e=>/已调用 \d+ 个工具|^Used \d+ tools/.test(e.textContent??""))?.click(),t().filter(e=>/5\s*\/\s*5/.test(e.textContent??"")).pop()?.click(),await new Promise(e=>setTimeout(e,200)),n(e)}});export{f as default};
