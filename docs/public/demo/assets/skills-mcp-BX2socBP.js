const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SkillsWindow-CaIThutr.js","./vendor-react-BQh05DPd.js","./SkillsAppWindow-CKjKf-9k.js","./vite-runtime-BLAyYh1C.js","./SystemWindowShared-SdZ4m9bf.js","./ui-boot-Cj9pRLBM.js","./vendor-micro-F40BqDKm.js","./vendor-i18n-CZ93X8Ce.js","./vendor-markdown-shared-BiUC97MP.js","./vendor-katex-CJ4YwksL.js","./chat-core-BVhSNd9O.js","./app-main-RbDaZ6G9.js","./vendor-prose-state-x3RMrl8V.js","./vendor-lobehub-icons-pd46LheA.js","./NotificationContainer-SZNNY52E.js","./vendor-katex-DSydD-fn.css","./ui-boot-DTxft4Mv.css","./SystemWindowShared-uYp4CM45.css","./app-main-BqWiUIbU.css","./chat-core-B428SRKe.css"])))=>i.map(i=>d[i]);
import{_ as e}from"./vite-runtime-BLAyYh1C.js";import{J as t,l as n}from"./app-main-RbDaZ6G9.js";let a="~/.deep-student/skills",i=(e,t)=>`---
name: ${e.name}
description: ${e.description}
version: ${e.version}
author: ${e.author}
tags: [${e.tags.join(", ")}]
---

${t.trim()}
`,r={"kaoyan-math-coach":{files:[{path:"SKILL.md",content:i({name:t("考研数学错题教练","Math practice coach"),description:t("针对考研数学一的错题做归因：先判断是概念、计算还是审题问题，再给出同类变式题与易错点清单。用户上传错题、问「为什么我总错这类题」时使用。","Identify the concept, calculation or reading mistake behind a missed problem. Then try a similar one and review common errors."),version:"1.2.0",author:t("我","Me"),tags:[t("考研","Exams"),t("高等数学","Calculus"),t("错题","Mistakes")]},t(`
# 考研数学错题教练

## 工作流程
1. 读题并复述已知条件，确认用户的错误答案与正确答案。
2. 归因：概念不清 / 计算失误 / 审题偏差 / 方法选择不当，四选一并说明依据。
3. 给出 1 道同类变式题，让用户先做；做完再讲评。
4. 把易错点整理成一张「错因 → 对策」小表，必要时建议做成闪卡。

## 风格
- 不直接给完整解答，先给提示；用户卡住两次再展开。
- 公式用 LaTeX，步骤编号。
`,`# Math practice coach

1. Restate the known conditions and compare the two answers.
2. Identify where the reasoning, calculation or reading went wrong.
3. Present one new problem and let the learner attempt it before explaining.
4. Summarize the errors and strategies in a short table. Use LaTeX for equations.`))},{path:t("references/易错点清单.md","references/common-mistakes.md"),content:t("# 高数易错点\n\n- 洛必达法则使用前未验证 0/0 或 ∞/∞ 型\n- 定积分换元忘记换上下限\n- 多元函数可微与偏导存在混淆\n","# Common mistakes in calculus\n\n- Applying L’Hôpital’s rule before checking for an indeterminate form\n- Forgetting to update integration bounds after substitution\n- Confusing partial derivatives with differentiability\n")}]},"english-long-sentence":{files:[{path:"SKILL.md",content:i({name:t("英语长难句拆解","Sentence analysis"),description:t("把考研 / 四六级阅读里的长难句拆成主干与修饰成分，标出从句类型和翻译顺序，最后给出通顺译文。","Find the core statement of a complex sentence, identify each clause and paraphrase it in plain English."),version:"2.0.1",author:"study-tools-lab",tags:[t("考研英语","English"),t("阅读","Reading"),t("语法","Grammar")]},t(`
# 英语长难句拆解

1. 找谓语动词，确定主干（主谓宾 / 主系表）。
2. 用方括号标出从句、圆括号标出非谓语与介词短语。
3. 说明每个修饰成分修饰谁。
4. 按中文语序给出译文，并指出一个可以积累的表达。
`,`# Sentence analysis

1. Find the subject and main verb.
2. Mark subordinate clauses and phrases.
3. Explain what each phrase modifies.
4. Paraphrase the sentence and highlight one useful expression.`))}]},"organic-mechanism":{files:[{path:"SKILL.md",content:i({name:t("有机化学反应机理","Organic reaction mechanisms"),description:t("用电子推动箭头逐步讲解亲核取代、消除、加成等有机反应机理，并对比 SN1 / SN2 / E1 / E2 的条件差异。","Follow electron movement in substitution, elimination and addition reactions. Compare the conditions for SN1, SN2, E1 and E2."),version:"0.9.3",author:"chem-notes",tags:[t("有机化学","Organic chemistry"),t("反应机理","Mechanisms")]},t(`
# 有机化学反应机理

- 每一步写出中间体，标明电子流向。
- 先判断底物级数、亲核试剂强弱、溶剂类型，再判断走哪条机理。
- 结尾用一张表对比四种机理的速率方程、立体化学与重排可能。
`,`# Organic reaction mechanisms

- Show the intermediates and the direction of electron movement.
- Check the substrate, nucleophile and solvent.
- Compare reaction rates, stereochemistry and possible rearrangements.`))},{path:"scripts/draw_mechanism.py",content:t("# 用 RDKit 画反应机理示意图（需要本机 Python 环境）\n","# Draw a reaction mechanism with RDKit in a local Python environment.\n")}]}},s=[["linear-algebra-visual",t("线性代数几何直观","Visual linear algebra"),t("用二维 / 三维图像解释矩阵变换、特征向量与行列式的几何含义。","Illustrate matrix transformations, eigenvectors and determinants in two or three dimensions."),"1.4.0",3812,"math-viz",412],["feynman-explainer",t("费曼学习法讲解员","Feynman study partner"),t("让你用自己的话讲一遍概念，AI 找出讲不清的地方追问到底。","Explain a concept in your own words and take follow-up questions on unclear points."),"2.1.0",9604,"learn-better",1208],["ml-paper-reader",t("机器学习论文精读","Machine learning paper reader"),t("按「问题—方法—实验—局限」四段结构精读一篇机器学习论文，并生成复习卡片。","Review the problem, method, experiments and limitations of a paper, then make flashcards."),"1.0.6",5127,"paper-club",637],["kaoyan-politics-outline",t("考研政治知识框架","Political theory outline"),t("把马原、毛中特、史纲知识点整理成可背诵的框架与关键词。","Organize key terms and concepts from political theory and history."),"3.0.2",7960,"exam-notes",889],["ielts-writing-coach",t("雅思写作教练","IELTS writing coach"),t("按 TR / CC / LR / GRA 四项评分标准给出修改建议与范文片段。","Review your essay against four IELTS criteria and compare revisions."),"1.8.1",6245,"writing-desk",744],["pomodoro-planner",t("番茄学习计划","Pomodoro study planner"),t("把一周的学习任务拆成番茄钟，结合待办自动排进日程。","Split tasks for the week into focus sessions and add them to your schedule."),"0.7.0",2031,"focus-kit",198]],o=new Map(Object.entries(r).map(([e,{files:t}])=>[`${a}/${e}`,t.map(e=>({...e}))])),l=(e,n)=>Error(t(`${e}请在桌面版中使用。`,`${n} is available in the desktop app.`)),c=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),0x1000193)>>>0;return t.toString(16).padStart(8,"0").repeat(8)};function d(e){let[t,n,a,i,r,s,o]=e;return{slug:t,displayName:n,summary:a,version:i,downloads:r,ownerHandle:s,stars:o,verify:{ok:!0,decision:"pass",reasons:[],slug:t,version:i,securityStatus:"clean",securityPassed:!0,publisherHandle:s,publisherDisplayName:s}}}let p={"deep-student.skill-trust-overrides":JSON.stringify({"kaoyan-math-coach":{trust:"trusted",grantedAt:Date.now()-10368e5},"english-long-sentence":{trust:"trusted",grantedAt:Date.now()-432e6}})},m={title:t("技能与 MCP 扩展","Skills and MCP"),load:()=>e(()=>import("./SkillsWindow-CaIThutr.js"),true              ?__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]):void 0,import.meta.url).then(e=>e.default),handle:function(e,n){switch(e){case"skill_list_directories":{let e=String(n.path??"");if(e!==a)return[];return[...o.keys()].map(t=>({name:t.slice(e.length+1),path:t}))}case"skill_read_file":{let e=String(n.path??""),t=o.get(e.replace(/\/[^/]*$/,""))?.find(t=>`${e.replace(/\/[^/]*$/,"")}/${t.path}`===e);if(!t)throw Error(`File not found: ${e}`);return{content:t.content,path:e}}case"skill_list_package_files":return(o.get(String(n.path??""))??[]).map(e=>{let t;return{path:e.path,size:(t=e.content,new TextEncoder().encode(t).length)}});case"skill_create":{let e=`${String(n.basePath??a)}/${String(n.skillId)}`;return o.set(e,[{path:"SKILL.md",content:String(n.content??"")}]),{content:n.content,path:`${e}/SKILL.md`}}case"skill_update":{let e=String(n.path??""),t=o.get(e.replace(/\/[^/]*$/,""));if(!t)throw Error(`File not found: ${e}`);let a=t.find(e=>"SKILL.md"===e.path);return a&&(a.content=String(n.content??"")),{content:n.content,path:e}}case"skill_delete":return o.delete(String(n.path??"").replace(/\/SKILL\.md$/,"")),null;case"chat_v2_set_skill_trust":{let e=String(n.packageRoot??""),t=o.get(e)??[];return{skill_id:n.skillId,trusted:!!n.trusted,package_sha256:n.trusted?c(e+t.map(e=>e.content).join("")):null}}case"skill_check_updates":return[{skillId:"english-long-sentence",checkable:!0,updateAvailable:!1,sourceKind:"skill_market",sourceSummary:"skill_market:english-long-sentence@2.0.1",currentSha256:c("english-long-sentence"),remoteSha256:null,currentVersion:"2.0.1",remoteVersion:"2.0.1",error:null}];case"skill_market_search":{let e=String(n.q??"").trim().toLowerCase(),t=s.filter(t=>!e||`${t[0]} ${t[1]} ${t[2]}`.toLowerCase().includes(e)),a=String(n.sort??"trending");return{mode:e?"search":"browse",items:[...t].sort((e,t)=>"stars"===a?t[6]-e[6]:t[4]-e[4]).slice(0,Number(n.limit??30)).map(d)}}case"skill_market_skill_detail":{let e=s.find(e=>e[0]===n.slug);if(!e)throw Error("not found");let t=d(e);return{...t,description:t.summary,ownerDisplayName:t.ownerHandle}}case"skill_market_verify":{let e=s.find(e=>e[0]===n.slug);if(!e)throw Error("not found");return d(e).verify}case"skill_market_download_and_scan":{var r;let e,l=s.find(e=>e[0]===n.slug);if(!l)throw Error("not found");let d=function(e){let[,n,a,r,,s]=e;return[{path:"SKILL.md",content:i({name:n,description:a,version:r,author:s,tags:[t("社区市场","Community")]},`# ${n}

${a}
`)}]}(l),p=`${a}/${l[0]}`;return n.install&&o.set(p,d),{slug:l[0],version:l[3],provenance:`skill_market:${l[0]}@${l[3]}`,tempZipPath:n.install?null:`/tmp/skill-market/${l[0]}.zip`,sourceKind:"skill_market",scan:(r=l[0],e=d.filter(e=>e.path.startsWith("scripts/")).length,{skill_id:r,path:p,files_extracted:d.length,scripts_count:e,references_count:d.filter(e=>e.path.startsWith("references/")).length,allowed_tools_count:0,package_sha256:c(r+d.map(e=>e.content).join("")),risk_level:e?"medium":"low",risk_signals:e?["包含脚本文件（scripts/）"]:[],requires:{bins:[],env:[],python_packages:[],invalid:[],missing_count:0}}),installed:!!n.install}}case"skill_tap_catalog":case"skill_tap_install":throw l("从 GitHub 技能源安装需要联网，","Installing from a GitHub skill source");case"skill_import_zip":throw l("导入技能包要读取本机文件，","Importing a skill package");case"skill_export_tap":throw l("导出技能源要写入本机文件，","Exporting a skill source");case"skill_update_from_source":throw l("更新技能需要联网，","Updating a skill");default:return}},localStorage:p,namespaces:["mindmap","sidebar","skills","workbench","mcp","settings","app_menu"],async prepare(){let{default:i}=await e(async()=>{let{default:e}=await import("./app-main-RbDaZ6G9.js").then(e=>e.t);return{default:e}},true              ?__vite__mapDeps([18]):void 0,import.meta.url);i.addResource(n,"skills","builtinNames.plugin-workshop-dev",t("AI 插件工坊开发技能","AI Plugin Workshop development")),i.addResource(n,"skills","builtinDescriptions.plugin-workshop-dev",t("创建 DeepStudent 的 .dstuplugin 扩展。","Build .dstuplugin extensions for DeepStudent."));let r=i.options.missingKeyHandler;if("function"!=typeof r)return;let l=/^builtin(Names|Descriptions)\.(.+)$/;i.options.missingKeyHandler=(e,t,n,...i)=>{var c;let d="skills"===t?l.exec(n):null;d&&(c=d[2],o.has(`${a}/${c}`)||s.some(e=>e[0]===c))||r(e,t,n,...i)}}};export{m as default};
