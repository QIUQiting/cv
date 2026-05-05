import { useState } from 'react';
import { Building2, ChevronDown, Calendar, TrendingUp, Target } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  logo: string;
  period: string;
  title: string;
  subtitle: string;
  color: string;
  bgLight: string;
  responsibilities: { label: string; detail: string }[];
  impacts: { metric: string; description: string }[];
}

const experiences: Experience[] = [
  {
    id: 'hellobike',
    company: '哈啰',
    logo: '哈',
    period: '2025.09 – 2026.01',
    title: '用增商业分析实习生',
    subtitle: '顺风车业务',
    color: 'from-blue-500 to-indigo-600',
    bgLight: 'bg-blue-50',
    responsibilities: [
      {
        label: '学生特权',
        detail: '负责学生特权 AB 实验方案与指标体系设计，搭建全链路转化漏斗监控看板，完成分群分端与补贴区间异质性分析，识别高响应人群及最优补贴区间，支撑策略推全与精细化投放',
      },
      {
        label: '场站分析',
        detail: '围绕火箭班低接完率问题开展多维归因，结合用户调研与取消用户画像定位夜间价格冲突，对标竞品定价与承接机制，协同产运提出新增品类与调价组合方案',
      },
      {
        label: '携宠出行',
        detail: '拆解携宠订单结构与价敏，构建司乘画像，识别拒单与取消主因，提出针对性优化建议',
      },
    ],
    impacts: [
      { metric: '+38%', description: '完单量显著增量（学生特权 AB 实验策略推全）' },
      { metric: '+5%', description: '预计接完率提升（场站归因与调价优化）' },
      { metric: '+5%', description: '发完率提升（携宠出行策略优化）' },
    ],
  },
  {
    id: 'meituan',
    company: '美团',
    logo: '美',
    period: '2025.03 – 2025.07',
    title: '用增渠道运营实习生',
    subtitle: '休丽业务',
    color: 'from-yellow-400 to-orange-500',
    bgLight: 'bg-yellow-50',
    responsibilities: [
      {
        label: '大促运营',
        detail: '深度参与 4 场 S 级节点大促（踏青季、超品日等）的全链路运营，与销售团队对接，动员商家提供优质供给，保障招商选品结构及资源位配置，协调多方资源推动活动机制迭代',
      },
      {
        label: '站外投放',
        detail: '运营 10+ 站外权益生态渠道，通过渠道分析、差异化券投放和渠道拓展，驱动日均订单持续提升',
      },
      {
        label: '数据基建',
        detail: '独立搭建商品交易、券转化、交易人群画像 3 张看板，满足数据周度监控需要与异动排查；分析渠道爆品画像，结合站内数据进行新客行为分析',
      },
    ],
    impacts: [
      { metric: '100%', description: '活动 GMV 达成率（4 场 S 级大促全部达标）' },
      { metric: '+200pp', description: '日均订单提升（站外差异化券投放驱动）' },
      { metric: '3张', description: '独立搭建数据看板，支撑周度监控与异动排查' },
    ],
  },
  {
    id: 'dewu',
    company: '得物',
    logo: '得',
    period: '2024.10 – 2025.01',
    title: '策略运营实习生',
    subtitle: '费率 / 补贴业务',
    color: 'from-slate-600 to-slate-800',
    bgLight: 'bg-slate-50',
    responsibilities: [
      {
        label: '费率测算',
        detail: '使用 SQL 和 Excel 测算商家返利、费率和补贴等数据，撰写并优化 6 份 SOP，对日常运营显著提效',
      },
      {
        label: '调价监控',
        detail: '设计调价商家流失指标体系并搭建看板，监控 4 类调价场景的异常波动并设置预警，实现周度智能监控',
      },
      {
        label: '商家运营支持',
        detail: '参与 100+ 商家调研，梳理招商流程与产品问题，分析 ROI 与流失情况，为策略优化提供决策依据',
      },
    ],
    impacts: [
      { metric: '+50%', description: '运营提效（6 份 SOP 优化后日常操作效率）' },
      { metric: '4类', description: '调价场景监控体系，实现周度异常预警' },
      { metric: '100+', description: '商家调研样本，支撑费率策略优化' },
    ],
  },
];

export function ExperienceSection() {
  const [selectedExp, setSelectedExp] = useState<string | null>(null);

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-accent/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-full mb-4">
            <Building2 className="w-4 h-4" />
            <span className="text-sm">Professional Journey</span>
          </div>
          <h2 className="mb-3">工作经历</h2>
          <p className="text-muted-foreground text-sm">
            三段互联网大厂实习，用数据驱动增长落地
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-8">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-1/2 -translate-x-1/2 w-[70%] h-0.5 bg-gradient-to-r from-blue-400 via-yellow-400 to-slate-500 opacity-30 z-0" />

          <div className="grid md:grid-cols-3 gap-5 relative z-10">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setSelectedExp(selectedExp === exp.id ? null : exp.id)}
                className={`group relative p-6 bg-card border-2 rounded-2xl text-left transition-all duration-200 hover:shadow-xl ${
                  selectedExp === exp.id
                    ? 'border-transparent shadow-xl ring-2 ring-violet-400/40'
                    : 'border-border hover:border-transparent hover:ring-1 hover:ring-border'
                }`}
              >
                {/* Company badge */}
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${exp.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-md`}
                >
                  <span className="text-xl">{exp.logo}</span>
                </div>

                <div className="mb-1">
                  <h3 className="leading-snug">{exp.company}</h3>
                  <p className="text-sm text-muted-foreground">{exp.title}</p>
                  <p className="text-xs text-muted-foreground/70">{exp.subtitle}</p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-3 mb-4">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.period}</span>
                </div>

                {/* Impact pills */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.impacts.map((imp) => (
                    <span
                      key={imp.metric}
                      className={`px-2 py-0.5 ${exp.bgLight} rounded text-xs`}
                    >
                      {imp.metric}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs text-violet-500">
                  {selectedExp === exp.id ? '收起详情' : '展开详情'}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      selectedExp === exp.id ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        {selectedExp && (() => {
          const exp = experiences.find((e) => e.id === selectedExp)!;
          return (
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${exp.color} rounded-xl flex items-center justify-center text-white shadow`}
                >
                  <span>{exp.logo}</span>
                </div>
                <div>
                  <h3 className="leading-none mb-0.5">{exp.company} · {exp.title}</h3>
                  <p className="text-xs text-muted-foreground">{exp.subtitle} | {exp.period}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Responsibilities */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-violet-500" />
                    <h4>职责 Responsibility</h4>
                  </div>
                  <div className="space-y-4">
                    {exp.responsibilities.map((item) => (
                      <div key={item.label} className="pl-3 border-l-2 border-violet-200">
                        <p className="text-sm mb-1">
                          <span className="text-foreground">{item.label}：</span>
                          <span className="text-muted-foreground">{item.detail}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-4 h-4 text-pink-500" />
                    <h4>成果 Impact</h4>
                  </div>
                  <div className="space-y-3">
                    {exp.impacts.map((item) => (
                      <div
                        key={item.metric}
                        className={`flex items-start gap-3 p-3 ${exp.bgLight} rounded-xl`}
                      >
                        <span
                          className={`text-lg bg-gradient-to-br ${exp.color} bg-clip-text text-transparent shrink-0`}
                        >
                          {item.metric}
                        </span>
                        <p className="text-sm text-muted-foreground leading-snug">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
