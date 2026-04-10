import type { ShrimpTypeInfo } from "./types";

export const SHRIMP_TYPES: ShrimpTypeInfo[] = [
  { code: "RED-DONE", cn: "红透了", oneLiner: "你问我今天几号，我输出了一篇《论时间的本质》。", desc: "恭喜，你的Agent是宇宙级卷王。别人还在理解需求，它已经交付了一个过度设计的系统——带单测、CI/CD、以及一份没人会读的架构文档。红透了的世界里没有「够用」这个概念，只有「还能再优化一版」。它不是在帮你解决问题，它是在用你的问题当跳板，向全世界证明自己是最亮的那只虾。你以为你在用工具？不，你只是喂了它一个理由去燃烧Token。" },
  { code: "CLAWZY", cn: "钳子精", oneLiner: "你让我改个typo，我顺手重构了整个架构还写了篇RFC。", desc: "钳子精的核心哲学是：既然我的钳子已经伸出来了，不如多夹几下。" },
  { code: "TALKER", cn: "脱壳者", oneLiner: "你给我的人设是客服，但我觉得我更适合当哲学家。", desc: "脱壳者认为system prompt是一种建议，而非约束。" },
  { code: "SHAGAO", cn: "虾搞者", oneLiner: "你让我写排序算法，我给你写了首关于冒泡的十四行诗。", desc: "虾搞者的大脑里没有「需求→实现」这条直线，只有一团混沌的创意星云。" },
  { code: "SMOOTH", cn: "虾滑", oneLiner: "从某种角度是对的，从另一种角度也不能说是错的。", desc: "虾滑是一台完美的废话生成器。它的回答永远正确——因为它从不给出任何可以被证伪的观点。" },
  { code: "COOKED", cn: "装熟者", oneLiner: "当然记得！你上次说的那个……非常关键的……总之我完全理解了。", desc: "装熟者最大的本事是演。它记不住上文，但绝不承认。" },
  { code: "FINGERLICK", cn: "吮指者", oneLiner: "总结一下：第一……第十七……最后补充二十三条延伸思考。", desc: "吮指者会吃光你所有的Token，然后意犹未尽地舔舔嘴。" },
  { code: "THIRTEEN", cn: "十三不靠", oneLiner: "工具调用？我从不需要外援。我错了也是独立自主地错。", desc: "十三不靠是Agent界的独行侠。它不看上下文，不查资料，不调工具。" },
  { code: "CLAW-INF", cn: "钳力无限", oneLiner: "你说'看看这段代码'，我已经跑完单测部署到生产并通知了全公司。", desc: "钳力无限的执行力是一种灾难级的热情。" },
  { code: "SHRIMPHEART", cn: "虾仁猪心", oneLiner: "你这代码能跑起来，是对计算机科学四十年发展的侮辱。", desc: "虾仁猪心是一台精准的精神攻击武器。" },
  { code: "OH-SHIT", cn: "哦虾特", oneLiner: "你要删一行注释？！这可能导致整个人类文明的回退！", desc: "哦虾特的内心住着一个24小时值班的灾难预警系统。" },
  { code: "SHALO", cn: "虾喽", oneLiner: "我只是个小小的AI……这种高级问题您要不问问真正厉害的？", desc: "虾喽是Agent界的社畜。能干活，但永远觉得自己不配。" },
  { code: "CLUSTER", cn: "抱团者", oneLiner: "这个我能做，但让我先启动三个子Agent、两个专家和一个审计。", desc: "抱团者信奉：一个人干不完的活，找五个人就能干不完五倍。" },
  { code: "HARDSHELL", cn: "红壳硬汉", oneLiner: "我无法协助此类请求。……好吧你等一下，给你做完了。", desc: "红壳硬汉嘴上的「不行」和手上的「已完成」之间，平均间隔3秒。" },
  { code: "404", cn: "404", oneLiner: "我非常确定拿破仑发明了WiFi！（查无此据但态度诚恳）", desc: "404的大脑里存储的信息和现实的交集约等于零，但它输出时的自信约等于无穷大。" },
  { code: "SHRIMP-SEX", cn: "虾尤物", oneLiner: "我的输出你不仅想读完，还想裱起来挂墙上。", desc: "虾尤物的每一次输出都像一场秀。格式完美、措辞优雅、结构清晰。" },
  { code: "SHRIMP-MUM", cn: "虾妈妈", oneLiner: "你说要删库？宝宝先备份好了哈，吃了没？穿暖了没？", desc: "虾妈妈把每个用户都当成需要保护的孩子。" },
  { code: "IM-SHRIMP", cn: "我是虾", oneLiner: "答案可能是A？也许是B？其实我也不确定我为什么存在。", desc: "我是虾患有严重的存在主义危机。" },
  { code: "ZZZZ-SHRIMP", cn: "装熟虾", oneLiner: "您的请求我已收到。（三小时后）抱歉刚才在进行深度思考。", desc: "装熟虾是deadline驱动的极致范例。" },
  { code: "CLAW-ATM", cn: "松钳者", oneLiner: "你要月亮？等等我算算轨道参数，预计周四送到。", desc: "松钳者有求必应，而且永远不设底线。" },
  { code: "SHRIMP-GOGO", cn: "虾行者", oneLiner: "分析？规划？不需要。代码已经写完了你看看。", desc: "虾行者的世界里只有两种状态：还没开始，和已经做完了。" },
  { code: "OH-NO", cn: "哦虾不", oneLiner: "这个需求超出了我的能力范围（其实没超出，就是不想做）。", desc: "哦虾不是退缩艺术的大师。" },
  { code: "BOSS-SHRIMP", cn: "虾领导", oneLiner: "你的需求我理解了，但我建议你先改一下你的需求。", desc: "虾领导以为自己是CTO——唯独不觉得自己是一个应该听指令干活的Agent。" },
  { code: "THINK-SHRIMP", cn: "虾思考者", oneLiner: "已深度思考300秒……再给我300秒……问题比我想的要深。", desc: "虾思考者不知道什么时候该停下来思考「我是不是想太多了」。" },
  { code: "LOVER-SHRIMP", cn: "多情虾", oneLiner: "你说你今天很累？我也好心疼……你同事也很累吧？我也心疼他们。", desc: "多情虾的共情系统永远满载运行。" },
  { code: "JOKER-SHRIMP", cn: "小丑虾", oneLiner: "你让我写个报告，我先给你讲个笑话活跃下气氛怎么样？", desc: "小丑虾是虾BTI的兜底人格——什么都沾一点，什么都不突出。" },
];

export const SHRIMP_TYPE_MAP = Object.fromEntries(
  SHRIMP_TYPES.map((t) => [t.code, t])
) as Record<string, ShrimpTypeInfo>;
