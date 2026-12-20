const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./NotesWorkspaceApp-EZlvd7Vv.js","./vite-runtime-BLAyYh1C.js","./vendor-react-BQh05DPd.js","./chat-core-BVhSNd9O.js","./ui-boot-Cj9pRLBM.js","./vendor-micro-F40BqDKm.js","./vendor-i18n-CZ93X8Ce.js","./vendor-markdown-shared-BiUC97MP.js","./vendor-katex-CJ4YwksL.js","./app-main-RbDaZ6G9.js","./vendor-prose-state-x3RMrl8V.js","./vendor-lobehub-icons-pd46LheA.js","./notes.commands-_eAcUKXA.js","./useResourceSearch-DyI--cZg.js","./globalSearchProviders-CUdLFSTN.js","./newSession-BEjbIRC6.js","./register-DB0yGxZE.js","./notesFindQuery-nKu1UwmZ.js","./ContentCloseConfirmation-DYj01JWQ.js","./SystemWindowShared-SdZ4m9bf.js","./createFromWikilink-CIHBfR2E.js","./window-DDEVkQcK.js","./focusModeOwnership-DFB0F-MJ.js","./mindmapStore-BDqy_erQ.js","./find-dYXejs7S.js","./pasteMarkdown-XPstn9iK.js","./vendor-katex-DSydD-fn.css","./ui-boot-DTxft4Mv.css","./app-main-BqWiUIbU.css","./chat-core-B428SRKe.css","./SystemWindowShared-uYp4CM45.css","./NotesWorkspaceApp-hWzXzSmz.css","./NotesDemoWindow-BVIIG1bw.js","./openNoteEvent-DwtI8XY2.js","./NotificationContainer-SZNNY52E.js"])))=>i.map(i=>d[i]);
import{_ as e}from"./vite-runtime-BLAyYh1C.js";import{J as t}from"./app-main-RbDaZ6G9.js";import{c as a,h as r,d as n,r as o,g as i,l as s,a as d,M as l,p as u}from"./i18nPatch-qzQL7dTX.js";let c="fd_demo_linear_algebra",m="fd_demo_la_mistakes",p="fd_demo_mlsys",_=[{id:c,parentId:null,title:t("线性代数","Linear Algebra"),sortOrder:0},{id:m,parentId:c,title:t("错题复盘","Mistake Review"),sortOrder:0},{id:p,parentId:null,title:t("机器学习系统","Machine Learning Systems"),sortOrder:1}],g="note_demo_eigen";function $(e){let t=new Date;return t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}let f=[{id:g,title:t("特征值与特征向量","Eigenvalues and Eigenvectors"),folderId:c,tags:[t("线性代数","Linear Algebra"),t("期末复习","Finals")],favorite:!0,props:{study_course:t("线性代数","Linear Algebra"),study_chapter:t("第 5 章","Chapter 5"),study_mastery:"learning",study_review_date:$(1),[t("来源","Source")]:t("同济版教材 + 课堂笔记","Textbook and lecture notes")},createdDaysAgo:9,updatedDaysAgo:0,content:t(`## 定义

设 $A$ 是 $n$ 阶方阵，若存在数 $\\lambda$ 和**非零**向量 $\\boldsymbol{x}$ 使

$$
A\\boldsymbol{x}=\\lambda\\boldsymbol{x}
$$

则称 $\\lambda$ 为 $A$ 的**特征值**，$\\boldsymbol{x}$ 为对应的**特征向量**。移项得齐次方程组 $(\\lambda E-A)\\boldsymbol{x}=\\boldsymbol{0}$，它有非零解当且仅当

$$
\\lvert \\lambda E-A\\rvert = 0
$$

这就是**特征方程**，左边是关于 $\\lambda$ 的 $n$ 次多项式（特征多项式）。行列式的展开技巧见 [[行列式的计算]]。

## 求解步骤

1. 写出特征多项式 $\\lvert \\lambda E-A\\rvert$，因式分解求出全部特征值 $\\lambda_1,\\dots,\\lambda_n$
2. 对每个 $\\lambda_i$，解齐次方程组 $(\\lambda_i E-A)\\boldsymbol{x}=\\boldsymbol{0}$
3. 基础解系就是属于 $\\lambda_i$ 的线性无关特征向量，全体非零线性组合即全部特征向量

## 重要性质

- 特征值之和等于迹：$\\sum_{i=1}^{n}\\lambda_i=\\operatorname{tr}A$
- 特征值之积等于行列式：$\\prod_{i=1}^{n}\\lambda_i=\\lvert A\\rvert$，所以 $A$ 可逆 $\\iff$ 没有零特征值
- 属于**不同**特征值的特征向量线性无关
- 若 $A\\boldsymbol{x}=\\lambda\\boldsymbol{x}$，则 $f(A)\\boldsymbol{x}=f(\\lambda)\\boldsymbol{x}$，例如 $A^{-1}$ 的特征值为 $\\dfrac{1}{\\lambda}$

> 易错：特征向量必须非零；同一个特征值的特征向量有无穷多个。错题见 [[错题复盘 \xb7 第 5 章]]。

## 例题

求 $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ 的特征值。

$\\lvert \\lambda E-A\\rvert=(\\lambda-2)^2-1=(\\lambda-1)(\\lambda-3)$，所以 $\\lambda_1=1,\\ \\lambda_2=3$；对应特征向量 $(1,-1)^{\\mathrm T}$ 与 $(1,1)^{\\mathrm T}$。验算：$1+3=4=\\operatorname{tr}A$，$1\\times3=3=\\lvert A\\rvert$。

## 和后面章节的联系

- [[矩阵的相似对角化]]：有 $n$ 个线性无关的特征向量 $\\iff$ 可对角化
- [[二次型与正定矩阵]]：实对称矩阵的特征值决定二次型的标准形与正定性
- 机器学习里的 PCA 就是对协方差矩阵做特征分解，见 [[数据并行训练]] 前置的数学复习

## 待办

- [x] 整理课本例 5.3、5.5
- [ ] 做完习题 5-2 第 4、7、9 题
- [ ] 周五前把本章生成导图背一遍
`,String.raw`## Definition

For a square matrix $A$, an **eigenvector** $x$ is a **nonzero** vector that satisfies

$$
Ax = \lambda x
$$

The scalar $\lambda$ is its **eigenvalue**. The equation $(\lambda I-A)x=0$ has a nonzero solution precisely when

$$
\det(\lambda I-A) = 0
$$

This is the **characteristic equation**. For expansion techniques, see [[Computing Determinants]].

## Finding the eigenvectors

1. Factor the characteristic polynomial.
2. Solve $(\lambda I-A)x=0$ for each distinct root.
3. Find a basis of each null space. Any nonzero combination within a single eigenspace is an eigenvector.

## Key properties

- Counting multiplicity, the eigenvalues sum to the trace and multiply to the determinant.
- Eigenvectors for distinct eigenvalues are linearly independent.
- If $Ax=\lambda x$, then $p(A)x=p(\lambda)x$ for any polynomial $p$.

> The zero vector cannot be an eigenvector, but zero can be an eigenvalue. See [[Ch. 5 Mistakes]].

## Example

Find the eigenvalues of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

The polynomial $(\lambda-2)^2-1$ factors as $(\lambda-1)(\lambda-3)$. The eigenvectors $(1,-1)^T$ and $(1,1)^T$ correspond to 1 and 3. Their eigenvalues sum to 4 and multiply to 3.

## Connections

- [[Diagonalization]] requires a basis of eigenvectors.
- [[Quadratic Forms]] use the eigenvalues of symmetric matrices.
- Before revisiting [[Data Parallelism]], review PCA and the covariance matrix.

## To do

- [x] Review examples 5.3 and 5.5
- [ ] Solve problems 4, 7 and 9 in section 5.2
- [ ] Recite the chapter mind map by Friday
`)},{id:"note_demo_diag",title:t("矩阵的相似对角化","Diagonalization"),folderId:c,tags:[t("线性代数","Linear Algebra")],props:{study_course:t("线性代数","Linear Algebra"),study_chapter:t("第 5 章","Chapter 5"),study_mastery:"needs-review",study_review_date:$(-1)},createdDaysAgo:7,updatedDaysAgo:2,content:t(`## 相似

若存在可逆矩阵 $P$ 使 $P^{-1}AP=B$，称 $A$ 与 $B$ **相似**。相似矩阵有相同的特征多项式，因此特征值、迹、行列式、秩都相同。

## 可对角化的判定

- 充要条件：$A$ 有 $n$ 个线性无关的特征向量（回顾 [[特征值与特征向量]]）
- 充分条件：$A$ 有 $n$ 个互不相同的特征值
- 对每个 $k$ 重特征值 $\\lambda$，要求 $n-r(\\lambda E-A)=k$（几何重数 = 代数重数）

## 对角化步骤

1. 求出全部特征值与特征向量
2. 以特征向量为列拼出 $P=(\\boldsymbol{p}_1,\\dots,\\boldsymbol{p}_n)$
3. $P^{-1}AP=\\Lambda=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)$，**顺序要一一对应**

## 应用：求矩阵的幂

$$
A^{k}=P\\Lambda^{k}P^{-1}
$$

实对称矩阵还能用正交矩阵对角化，见 [[二次型与正定矩阵]]。
`,String.raw`## Similarity

If $P$ is invertible and $P^{-1}AP=B$, then $A$ and $B$ share a characteristic polynomial, eigenvalues, trace, determinant and rank.

## When is a matrix diagonalizable?

- A square matrix needs a basis of eigenvectors. See [[Eigenvalues and Eigenvectors]].
- Distinct eigenvalues guarantee such a basis.
- For each repeated root, geometric and algebraic multiplicities must agree.

## Building the change of basis

1. Find an eigenbasis.
2. Put its vectors in the columns of $P$.
3. Order the diagonal entries of $\Lambda$ to match those columns.

## Matrix powers

$$
A^k=P\Lambda^kP^{-1}
$$

For a real symmetric matrix we can use an orthogonal matrix. See [[Quadratic Forms]].
`)},{id:"note_demo_det",title:t("行列式的计算","Computing Determinants"),folderId:c,tags:[t("线性代数","Linear Algebra"),t("计算技巧","Techniques")],props:{study_course:t("线性代数","Linear Algebra"),study_chapter:t("第 1 章","Chapter 1"),study_mastery:"mastered"},createdDaysAgo:30,updatedDaysAgo:12,content:t(`## 常用方法

- **化三角形**：用行变换把行列式化成上三角，结果是主对角线乘积
- **按行（列）展开**：$D=\\sum_{j} a_{ij}A_{ij}$，优先选零多的一行
- **范德蒙德行列式**：$\\prod_{1\\le j<i\\le n}(x_i-x_j)$

## 性质速记

1. 两行互换，行列式变号
2. 某行乘 $k$，行列式乘 $k$
3. 某行的 $k$ 倍加到另一行，行列式不变
4. $\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert$，$\\lvert kA\\rvert=k^{n}\\lvert A\\rvert$

求特征多项式时经常要算含参数 $\\lambda$ 的行列式，技巧同上，见 [[特征值与特征向量]]。
`,String.raw`## Strategies

- Add multiples of rows to reduce a matrix to triangular form. Multiply its diagonal entries.
- Expand along the row with the most zeros.
- For a Vandermonde matrix, use $\prod_{1\le j<i\le n}(x_i-x_j)$.

## Row operations

1. Swapping two rows flips the sign.
2. Scaling one row by $k$ scales the determinant by $k$.
3. Adding a multiple of another row leaves the determinant unchanged.

These methods also work for the characteristic polynomial in [[Eigenvalues and Eigenvectors]].
`)},{id:"note_demo_quadratic",title:t("二次型与正定矩阵","Quadratic Forms"),folderId:c,tags:[t("线性代数","Linear Algebra"),t("期末复习","Finals")],props:{study_course:t("线性代数","Linear Algebra"),study_chapter:t("第 6 章","Chapter 6"),study_mastery:"unstarted",study_review_date:$(4)},createdDaysAgo:3,updatedDaysAgo:3,content:t(`## 二次型的矩阵表示

$$
f(\\boldsymbol{x})=\\boldsymbol{x}^{\\mathrm T}A\\boldsymbol{x},\\quad A^{\\mathrm T}=A
$$

## 化标准形

实对称矩阵 $A$ 一定存在正交矩阵 $Q$，使 $Q^{\\mathrm T}AQ=\\Lambda$。令 $\\boldsymbol{x}=Q\\boldsymbol{y}$，得标准形 $f=\\lambda_1y_1^2+\\dots+\\lambda_ny_n^2$——系数正是 [[特征值与特征向量]] 里求出的特征值。

## 正定的判定

- 全部特征值大于 0
- 顺序主子式全部大于 0（行列式算法见 [[行列式的计算]]）
- 存在可逆矩阵 $C$ 使 $A=C^{\\mathrm T}C$
`,String.raw`## Matrix form

$$
f(x)=x^T A x, \quad A^T=A
$$

## Principal axes

Take an orthogonal matrix $Q$ with $Q^TAQ=\Lambda$. Setting $x=Qy$ gives $f=\sum_i \lambda_i y_i^2$. See [[Eigenvalues and Eigenvectors]].

## Positive definiteness

Any one of these tests is sufficient for a real symmetric matrix.

- All eigenvalues are positive.
- All leading principal minors are positive. See [[Computing Determinants]].
- An invertible $C$ satisfies $A=C^T C$.
`)},{id:"note_demo_mistakes5",title:t("错题复盘 · 第 5 章","Ch. 5 Mistakes"),folderId:m,tags:[t("错题","Corrections"),t("线性代数","Linear Algebra")],props:{study_course:t("线性代数","Linear Algebra"),study_chapter:t("第 5 章","Chapter 5"),study_mastery:"needs-review",study_review_date:$(0)},createdDaysAgo:2,updatedDaysAgo:1,content:t(`## 题目

已知 $A^2=A$，求 $A$ 的特征值的可能取值。

## 我的错解

直接写 $\\lambda^2=\\lambda$，得 $\\lambda=1$，**漏了 $\\lambda=0$**。

## 正确思路

设 $A\\boldsymbol{x}=\\lambda\\boldsymbol{x}$，则 $A^2\\boldsymbol{x}=\\lambda^2\\boldsymbol{x}=A\\boldsymbol{x}=\\lambda\\boldsymbol{x}$，因 $\\boldsymbol{x}\\neq\\boldsymbol{0}$ 得 $\\lambda^2-\\lambda=0$，所以 $\\lambda\\in\\{0,1\\}$。

## 反思

- 解方程不能随手约掉 $\\lambda$
- 「矩阵多项式 → 特征值多项式」这条性质见 [[特征值与特征向量]]
`,String.raw`## Problem

If $A^2=A$, what eigenvalues can $A$ have?

## My mistake

I divided $\lambda^2=\lambda$ by $\lambda$ and lost the zero solution.

## Correction

For an eigenvector $x$, we have $A^2x=\lambda^2x=Ax=\lambda x$. Since $x$ is nonzero, $\lambda(\lambda-1)=0$. Both 0 and 1 are possible.

## Reminder

Factor first. See [[Eigenvalues and Eigenvectors]] for the polynomial rule.
`)},{id:"note_demo_dp",title:t("数据并行训练","Data Parallelism"),folderId:p,tags:[t("机器学习系统","Machine Learning Systems"),t("分布式","Distributed")],props:{study_course:t("机器学习系统","Machine Learning Systems"),study_chapter:t("第 3 章","Chapter 3"),study_mastery:"learning",study_review_date:$(6)},createdDaysAgo:14,updatedDaysAgo:4,content:t(`## 基本范式

1. 把一个 mini-batch 均分到 $K$ 个 worker，各自前向、反向得到局部梯度 $g_k$
2. 聚合：$g=\\frac{1}{K}\\sum_{k=1}^{K}g_k$，常用 [[AllReduce 通信原语]]
3. 每个 worker 用同一个 $g$ 更新参数，模型副本保持一致

## 同步的代价

- 每步都要等最慢的 worker（straggler）
- 通信量与参数量成正比，大模型下通信时间可能超过计算时间

## 优化方向

- 计算与通信重叠：反向传播一边算一边发送已完成层的梯度
- [[梯度压缩方法]]：量化、稀疏化，减少每步通信字节数
- 增大 batch 并配合学习率预热，降低通信频率
`,String.raw`## Training loop

1. Split a mini-batch evenly across $K$ workers.
2. Average their gradients with [[AllReduce]].
3. Apply the same update to every model replica.

## Synchronization costs

Each step waits for the slowest worker. Large models can spend more time communicating than computing.

## Options

- Overlap communication with backpropagation.
- Use [[Gradient Compression]] to send fewer bytes.
- Increase the batch size and warm up the learning rate.
`)},{id:"note_demo_allreduce",title:t("AllReduce 通信原语","AllReduce"),folderId:p,tags:[t("机器学习系统","Machine Learning Systems"),t("分布式","Distributed")],createdDaysAgo:13,updatedDaysAgo:5,content:t(`## Ring AllReduce

$K$ 个节点排成环，分两阶段：

1. **Reduce-Scatter**：$K-1$ 步后每个节点持有一段完整的归约结果
2. **All-Gather**：再 $K-1$ 步，把各段广播给所有节点

每个节点的通信量约为 $2\\cdot\\frac{K-1}{K}N$，与节点数基本无关，所以比参数服务器更易扩展。

用在 [[数据并行训练]] 的梯度聚合环节。
`,String.raw`## Ring AllReduce

Arrange $K$ workers in a ring.

1. **Reduce-scatter** leaves each worker with one reduced shard after $K-1$ rounds.
2. **All-gather** distributes all shards in another $K-1$ rounds.

For a tensor of size $N$, each worker sends $2(K-1)N/K$ bytes. This is the aggregation step in [[Data Parallelism]].
`)},{id:"note_demo_compress",title:t("梯度压缩方法","Gradient Compression"),folderId:p,tags:[t("机器学习系统","Machine Learning Systems")],createdDaysAgo:10,updatedDaysAgo:8,content:t(`## 量化

把 32 位浮点梯度量化成 8 位甚至 1 位（signSGD），通信量降为 $\\frac{1}{4}$ 到 $\\frac{1}{32}$。

## 稀疏化

只发送绝对值最大的 top-$k$ 个分量，其余累积到本地残差，下一步再补发（误差反馈）。

## 代价

压缩引入噪声，可能要更多迭代才能收敛；与 [[AllReduce 通信原语]] 配合时需要支持稀疏格式。参见 [[数据并行训练]]。
`,String.raw`## Quantization

Encoding 32-bit gradients in 8 bits reduces the payload by a factor of four.

## Sparsification

Transmit only the largest components by magnitude. Carry the residual into the next step.

## Trade-offs

Noise can increase the number of iterations. Sparse communication also needs support from [[AllReduce]]. See [[Data Parallelism]].
`)},{id:"note_demo_week",title:t("本周学习计划","Weekly Study Plan"),folderId:null,tags:[t("计划","Planning")],createdDaysAgo:2,updatedDaysAgo:0,content:t(`## 本周目标

- 线性代数第 5 章收尾，能独立做出对角化大题
- 机器学习系统读完第 3 章并整理笔记

## 安排

| 时间 | 内容 | 关联笔记 |
| --- | --- | --- |
| 周一 | 特征值例题 + 习题 5-2 | [[特征值与特征向量]] |
| 周三 | 相似对角化 | [[矩阵的相似对角化]] |
| 周五 | 第 3 章分布式训练 | [[数据并行训练]] |
| 周日 | 错题回顾、背导图 | [[错题复盘 \xb7 第 5 章]] |

## 本周复盘

- [x] 周一任务完成
- [ ] 周三任务
- [ ] 周五任务
`,String.raw`## Goals

- Solve the diagonalization exercise without hints.
- Read Chapter 3 of Machine Learning Systems.

## Schedule

| Day | Task | Notes |
| --- | --- | --- |
| Monday | Exercises 5.2 | [[Eigenvalues and Eigenvectors]] |
| Wednesday | Practice proofs | [[Diagonalization]] |
| Friday | Distributed training | [[Data Parallelism]] |
| Sunday | Review the mind map | [[Ch. 5 Mistakes]] |

## Progress

- [x] Monday exercises
- [ ] Wednesday proofs
- [ ] Friday reading
`)}],h=Date.now(),y=new Map,b=new Map,v=new Map,A=new Map,w=new Map,S=new Map,I=new Map,x=new Map;function k(e,t,a=Date.now(),r=e.content,n={}){let o=x.get(e.id)??[],i={version_id:`nv_${e.id}_${o.length+1}_${++E}`,note_id:e.id,parent_version_id:o[0]?.version_id??null,restored_from_version_id:null,title:e.title,source:t,created_at:new Date(a).toISOString(),pinned:!1,content_md:r,tags:[...e.tags],...n},s=o[0];return"edit"===t&&s?.source==="edit"&&!s.pinned&&a-Date.parse(s.created_at)<3e5?o[0]={...i,version_id:s.version_id,parent_version_id:s.parent_version_id}:o.unshift(i),x.set(e.id,o),o[0]}function D(e){let{content_md:t,tags:a,...r}=e;return{...r,content_bytes:z.encode(t).length}}let E=0;for(let e of _)v.set(e.id,{...e,isExpanded:!0,createdAt:h-3456e6,updatedAt:h-3456e6});for(let e of f)y.set(e.id,{id:e.id,title:e.title,content:e.content,tags:[...e.tags],props:{...e.props??{}},isFavorite:!!e.favorite,createdAt:h-864e5*e.createdDaysAgo-36e5,updatedAt:h-864e5*e.updatedDaysAgo-6e5}),e.folderId&&A.set(`note:${e.id}`,e.folderId);for(let e of y.values()){let t=e.content.indexOf("\n## ",Math.floor(e.content.length/2));k(e,"created",e.createdAt,t>0?e.content.slice(0,t+1):e.content),k(e,"edit",e.updatedAt)}function T(e){let t=0x811c9dc5;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),0x1000193);return(t>>>0).toString(16).padStart(8,"0")}function F(e){return{id:e.id,path:`/${e.id}`,name:e.title,type:"note",size:new TextEncoder().encode(e.content).length,createdAt:e.createdAt,updatedAt:e.updatedAt,resourceId:`res_${e.id}`,sourceId:e.id,resourceHash:T(e.content+e.updatedAt),previewType:"markdown",metadata:{isFavorite:e.isFavorite,tags:[...e.tags],props:{...e.props}}}}function L(){return s().map(e=>({id:e.id,path:`/${e.id}`,name:e.title,type:"mindmap",createdAt:Date.parse(e.createdAt),updatedAt:Date.parse(e.updatedAt),resourceId:e.resourceId,sourceId:e.id,resourceHash:T(e.id+e.updatedAt),previewType:"mindmap",metadata:{description:e.description??null,isFavorite:e.isFavorite,defaultView:e.defaultView,theme:e.theme??null}}))}function P(e){return String(e??"").split("/").filter(Boolean).at(-1)??""}function C(e){let t=y.get(e);return t?F(t):L().find(t=>t.id===e)??null}function M(e={},t){let a=e.types?.length?e.types:e.typeFilter?[e.typeFilter]:["note","mindmap"],r=[];a.includes("note")&&r.push(...[...y.values()].map(F)),a.includes("mindmap")&&r.push(...L()),e.folderId&&(r=r.filter(t=>A.get(`${t.type}:${t.id}`)===e.folderId)),e.isFavorite&&(r=r.filter(e=>e.metadata.isFavorite)),e.tags?.length&&(r=r.filter(t=>{let a=t.metadata.tags??[];return e.tags.every(e=>a.includes(e))})),e.propFilters?.length&&(r=r.filter(t=>{let a=t.metadata.props??{};return e.propFilters.every(e=>String(a[e.key]??"")===e.value)}));let n=(t??e.search??"").trim().toLocaleLowerCase();n&&(r=r.filter(e=>{if(e.name.toLocaleLowerCase().includes(n))return!0;if(void 0===t)return!1;let a="note"===e.type?y.get(e.id)?.content:i(e.id);return!!a?.toLocaleLowerCase().includes(n)}));let o=e.sortBy??"updatedAt",s="asc"===e.sortOrder?1:-1;r.sort((e,t)=>"name"===o?e.name.localeCompare(t.name,"zh-CN")*s:(e[o]-t[o])*s);let d=e.offset??0;return r.slice(d,d+(e.limit??1e3))}function O(e){let t=[],a=0;for(let[r,n]of A){if(n!==e)continue;let[o,i]=r.split(":");("note"===o?y.has(i):s().some(e=>e.id===i))&&t.push({id:`fi_${o}_${i}`,folderId:e,itemType:o,itemId:i,sortOrder:a++,createdAt:h})}return t}A.set(`mindmap:${d}`,c),A.set(`mindmap:${l}`,p);let R=/\[\[([^\]|#\n]+)(?:#([^\]|\n]+))?(?:\|([^\]\n]+))?\]\]/g,z=new TextEncoder;function N(e){let t=[];for(let a of e.matchAll(R))t.push({title:a[1].trim(),heading:a[2]?.trim()??null,alias:a[3]?.trim()??null,position:z.encode(e.slice(0,a.index??0)).length});return t}function K(e){let t=e.toLocaleLowerCase();for(let e of y.values())if(e.title.toLocaleLowerCase()===t)return e}function j(e){e.updatedAt=Math.max(Date.now(),e.updatedAt+1)}function q(e,t,a,r,n){let o=`note_demo_new_${Date.now().toString(36)}${++E}`,i={id:o,title:e,content:t,tags:n??[],props:r??{},isFavorite:!1,createdAt:Date.now(),updatedAt:Date.now()};return y.set(o,i),a&&A.set(`note:${o}`,a),i}let Q={tabs:[{key:`note:${g}`,type:"note",id:g,title:t("特征值与特征向量","Eigenvalues and Eigenvectors"),pinned:!1},{key:"note:note_demo_diag",type:"note",id:"note_demo_diag",title:t("矩阵的相似对角化","Diagonalization"),pinned:!1},{key:`mindmap:${d}`,type:"mindmap",id:d,title:t("第 5 章 · 特征值与特征向量","Ch. 5 · Eigenvalues and Eigenvectors"),pinned:!1}],activeTabKey:`note:${g}`,rightTabKey:null,focusedPane:"main",splitLayout:[50,50],backlinksOpen:"u">typeof window&&window.innerWidth>=900,explorerOpen:!0,collapsedFolderPaths:[]},B={title:t("笔记","Notes"),load:async()=>{let[{default:t},{createNotesDemoWindow:a}]=await Promise.all([e(()=>import("./NotesWorkspaceApp-EZlvd7Vv.js").then(e=>e.N),true              ?__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]):void 0,import.meta.url),e(()=>import("./NotesDemoWindow-BVIIG1bw.js"),true              ?__vite__mapDeps([32,2,4,5,1,6,7,8,3,9,10,11,33,34,26,27,28,29]):void 0,import.meta.url)]);return a(t)},instanceKey:g,launchPayload:{resourceType:"note",resourceId:g},handle:function e(s,d){if("vfs_create_mindmap"===s){let e=d.params??{},r=a(e.title||t("未命名导图","Untitled mind map"),e.content);return e.folderId&&v.has(e.folderId)&&A.set(`mindmap:${r.id}`,e.folderId),r}let l=r(s,d);if(void 0!==l)return l;switch(s){case"dstu_list":return M(d.options??{});case"dstu_search":return M(d.options??{},String(d.query??""));case"dstu_search_in_folder":return M({...d.options??{},folderId:String(d.folderId??"")},String(d.query??""));case"dstu_get":case"dstu_get_resource_by_path":return C(P(d.path));case"dstu_get_path_by_id":return`/${String(d.id??d.resourceId??d.sourceId??"")}`;case"dstu_get_content":{let e=P(d.path),a=y.get(e);if(a)return a.content;let r=i(e);if(null!==r)return r;throw Error(t("资源不存在","Resource not found"))}case"dstu_update":{let e=function(e){let a=y.get(P(e));if(!a)throw Error(t("笔记不存在","Note not found"));return a}(d.path);return"number"==typeof d.expectedUpdatedAtMs&&e.updatedAt,e.content=String(d.content??""),j(e),k(e,"edit"),F(e)}case"notes_update":{let e=d.note??{},a=y.get(String(e.id??""));if(!a)throw Error(t("笔记不存在","Note not found"));return"string"==typeof e.content_md&&(a.content=e.content_md),j(a),k(a,"edit"),{id:a.id,updated_at:new Date(a.updatedAt).toISOString()}}case"dstu_create":{let e=d.options??{},r=e.folderId??d.folderId??null;if("mindmap"===e.type){let n=a(e.name||t("未命名导图","Untitled mind map"),e.content);return r&&A.set(`mindmap:${n.id}`,r),C(n.id)}if(e.type&&"note"!==e.type)throw Error(t("演示里不能读写本地文件，请在桌面版中使用。","Local files are available in the desktop app."));let n=e.metadata??{};return F(q(e.name||t("未命名笔记","Untitled note"),e.content??"",r,n.props??void 0,Array.isArray(n.tags)?n.tags:void 0))}case"dstu_rename":{let e=P(d.path),a=String(d.newName??"").trim(),r=y.get(e);if(r)return r.title=a,j(r),F(r);if(o(e,a))return C(e);throw Error(t("资源不存在","Resource not found"))}case"dstu_set_metadata":{let e=P(d.path),t=y.get(e),a=d.metadata??{};if(t)return"string"==typeof a.title&&(t.title=a.title),Array.isArray(a.tags)&&(t.tags=a.tags.map(String)),a.props&&"object"==typeof a.props&&(t.props={...a.props}),"boolean"==typeof a.isFavorite&&(t.isFavorite=a.isFavorite),j(t),null;return"string"==typeof a.title&&o(e,a.title),null}case"dstu_set_favorite":{let e=P(d.path),t=y.get(e);return t?t.isFavorite=!!d.favorite:r("vfs_set_mindmap_favorite",{mindmapId:e,isFavorite:d.favorite}),null}case"dstu_delete":case"dstu_soft_delete":{let e=P(d.path),t=y.get(e);return t?(b.set(e,t),y.delete(e)):n(e),null}case"dstu_delete_many":{let t=d.paths??[];for(let a of t)e("dstu_delete",{path:a});return t.length}case"dstu_restore":case"dstu_trash_restore":{let e=P(d.path??d.id),a=b.get(e);if(!a)throw Error(t("回收站里没有这项","Not in trash"));return b.delete(e),y.set(e,a),F(a)}case"dstu_list_deleted":case"dstu_list_trash":return[...b.values()].map(F);case"dstu_purge":case"dstu_permanently_delete":return b.delete(P(d.path??d.id)),null;case"dstu_purge_all":case"dstu_empty_trash":{let e=b.size;return b.clear(),e}case"dstu_move_to_folder":case"dstu_move":{let e=P(d.src??d.path),t=C(e),a=String(d.folderId??P(d.dst)??"");return t&&v.has(a)&&A.set(`${t.type}:${e}`,a),t}case"dstu_export_formats":return["markdown"];case"dstu_export":case"notes_import_markdown":case"notes_import_markdown_batch":throw Error(t("演示里不能读写本地文件，请在桌面版中使用。","Local files are available in the desktop app."));case"dstu_folder_list":return[...v.values()];case"dstu_folder_get_tree":return function e(t){return[...v.values()].filter(e=>e.parentId===t).sort((e,t)=>e.sortOrder-t.sortOrder).map(t=>({folder:t,children:e(t.id),items:O(t.id)}))}(null);case"dstu_folder_get":return v.get(String(d.folderId??""))??null;case"dstu_folder_get_items":return O(d.folderId??null);case"dstu_folder_get_breadcrumbs":var u,c=d.folderId??null;let m=[],p=c?v.get(c):void 0;for(;p;)m.unshift({id:p.id,title:p.title}),p=p.parentId?v.get(p.parentId):void 0;return m;case"dstu_folder_create":{let e=`fd_demo_${Date.now().toString(36)}${++E}`,a={id:e,parentId:d.parentId??null,title:String(d.title??t("新建文件夹","New folder")),isExpanded:!0,sortOrder:v.size,createdAt:Date.now(),updatedAt:Date.now()};return v.set(e,a),a}case"dstu_folder_rename":{let e=v.get(String(d.folderId??""));return e&&Object.assign(e,{title:String(d.title??e.title),updatedAt:Date.now()}),null}case"dstu_folder_delete":return!function e(t){for(let a of[...v.values()].filter(e=>e.parentId===t))e(a.id);for(let[e,a]of[...A]){if(a!==t)continue;let[r,o]=e.split(":");if("note"===r){let e=y.get(o);e&&b.set(o,e),y.delete(o)}else n(o);A.delete(e)}v.delete(t)}(String(d.folderId??"")),null;case"dstu_folder_move":{let e=v.get(String(d.folderId??""));return e&&(e.parentId=d.newParentId??null),null}case"dstu_folder_set_expanded":{let e=v.get(String(d.folderId??""));return e&&(e.isExpanded=!!d.isExpanded),null}case"dstu_folder_add_item":case"dstu_folder_move_item":{let e=`${String(d.itemType)}:${String(d.itemId)}`,t=d.newFolderId??d.folderId??null;return t?A.set(e,t):A.delete(e),"dstu_folder_add_item"===s?{id:`fi_${e}`,folderId:t,itemType:d.itemType,itemId:d.itemId,sortOrder:0,createdAt:Date.now()}:null}case"dstu_folder_remove_item":return A.delete(`${String(d.itemType)}:${String(d.itemId)}`),null;case"dstu_folder_reorder":case"dstu_folder_reorder_items":case"notes_state_put":case"notes_state_delete":case"notes_editor_unregister":case"notes_editor_refresh_ack":return null;case"notes_list_tags":{let e=new Set;for(let t of y.values())t.tags.forEach(t=>e.add(t));return[...e]}case"notes_get_backlinks":var _=String(d.noteId??"");if(!y.get(_))return[];let g=[];for(let e of y.values())if(e.id!==_)for(let t of N(e.content))K(t.title)?.id===_&&g.push({sourceId:e.id,sourceTitle:e.title,heading:t.heading,alias:t.alias,position:t.position,sourceUpdatedAt:new Date(e.updatedAt).toISOString()});return g;case"notes_get_outgoing_links":let $;return u=String(d.noteId??""),($=y.get(u))?N($.content).map(e=>{let t=K(e.title);return{targetId:t?.id??null,targetTitle:e.title,heading:e.heading,alias:e.alias,position:e.position,linkType:"wikilink",resolved:!!t}}):[];case"notes_list_referencing_resource":case"notes_relation_list":case"notes_state_list":case"insight_list":return[];case"notes_get_format":{let e=y.get(String(d.noteId??""));return{note_id:String(d.noteId??""),content_format:"markdown-legacy",format_version:1,serializer_version:"markdown-v1",required_capabilities:[],updated_at:new Date(e?.updatedAt??Date.now()).toISOString()}}case"notes_get_pref":return w.get(String(d.key??""))??null;case"notes_set_pref":return w.set(String(d.key??""),d.value),!0;case"notes_history_list":{let e=x.get(String(d.noteId??""))??[];return{items:(d.pinnedOnly?e.filter(e=>e.pinned):e).map(D),next_cursor:null}}case"notes_history_get":{let e=(x.get(String(d.noteId??""))??[]).find(e=>e.version_id===d.versionId);if(!e)throw Error(t("版本不存在","Version not found"));return{...D(e),content_md:e.content_md,tags:e.tags,props:null,asset_refs:[],content_format:"markdown-legacy",format_version:1,serializer_version:"markdown-v1"}}case"notes_history_set_pinned":{let e=(x.get(String(d.noteId??""))??[]).find(e=>e.version_id===d.versionId);if(!e)throw Error(t("版本不存在","Version not found"));return e.pinned=!!d.pinned,D(e)}case"notes_history_current":{let e=y.get(String(d.noteId??""));if(!e)throw Error(t("笔记不存在","Note not found"));return{content_md:e.content,updated_at:new Date(e.updatedAt).toISOString(),title:e.title}}case"notes_history_restore_copy":case"notes_history_restore_selection_copy":{let e=y.get(String(d.noteId??"")),a=(x.get(String(d.noteId??""))??[]).find(e=>e.version_id===d.versionId);if(!e||!a)throw Error(t("版本不存在","Version not found"));let r=d.selection,n=r?a.content_md.split("\n").slice(r.start_line-1,r.end_line).join("\n"):a.content_md,o=q(t(`${e.title}（恢复的副本）`,`${e.title} (restored copy)`),n,null,{...e.props},[...e.tags]);return k(o,"restore_copy",Date.now(),n,{restored_from_version_id:a.version_id}),F(o)}case"notes_history_restore_current":{let e=y.get(String(d.noteId??"")),a=(x.get(String(d.noteId??""))??[]).find(e=>e.version_id===d.versionId);if(!e||!a)throw Error(t("版本不存在","Version not found"));k(e,"before_restore",Date.now(),e.content,{pinned:!0});let r=d.selection;return e.content=r?a.content_md.split("\n").slice(r.start_line-1,r.end_line).join("\n"):a.content_md,j(e),k(e,"edit",Date.now()+1,e.content,{restored_from_version_id:a.version_id,source:"edit"}),F(e)}case"notes_history_get_retention":case"notes_history_set_retention":return d.policy??{edit_bucket_seconds:300,max_edit_versions:null};case"start_enhanced_document_processing":throw Error(t("生成卡片要调用你配置的模型，演示里没有连接模型，请在桌面版中使用。","Generating cards calls your configured model. Please use the desktop app."));case"quick_assistant_show":throw Error(t("助手小窗是桌面版的独立窗口，请在桌面版中使用。","The assistant window is available in the desktop app."));case"notes_editor_register":case"notes_editor_heartbeat":return{participant_id:String(d.participantId??`pt_demo_${++E}`),expires_at:Math.floor(Date.now()/1e3)+60,active_lease:null};case"notes_editor_begin":{let e=`lease_demo_${++E}`,t=(d.noteIds??[]).map(String),a={token:e,operation_id:String(d.operationId??e),owner_id:String(d.participantId??""),phase:"ready",expires_at:Math.floor(Date.now()/1e3)+60,notes:t.map(e=>({note_id:e,updated_at:new Date(y.get(e)?.updatedAt??Date.now()).toISOString()})),waiting_for:[]};return S.set(e,a),a}case"notes_editor_lease_status":return S.get(String(d.token??""))??null;case"notes_editor_finish":{let e=String(d.lease?.token??""),t=S.get(e);return t&&(t.phase="finished"),t??null}case"notes_editor_freeze_ack":{let e=d.draft,t=String(d.lease?.token??"");return e&&"string"==typeof e.markdown&&I.set(t,e.markdown),null}case"notes_editor_flush":{let e=String(d.lease?.token??""),t=y.get(String(d.noteId??"")),a=I.get(e);return t&&void 0!==a&&(t.content=a,j(t)),t?{id:t.id,updated_at:new Date(t.updatedAt).toISOString()}:null}case"notes_editor_release":{let e=String(d.lease?.token??"");return S.delete(e),I.delete(e),null}case"memory_get_config":return{memoryRootFolderId:null,memoryRootFolderTitle:null};default:return}},localStorage:{"workbench.notesWorkspace.state.v1":JSON.stringify(Q)},namespaces:["common","notes","workbench","mindmap","vfs","dstu","backend_errors","graph_conflict","app_menu","translation"],prepare:u};export{B as default};
