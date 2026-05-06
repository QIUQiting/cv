import { useState } from 'react';
import { Building2, ChevronDown, Calendar, TrendingUp, Target, Sparkles } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  responsibilities: { label: string; detail: string }[];
  impacts: { metric: string; description: string; key: string }[];
}

interface Experience {
  id: string;
  company: string;
  logo: string;
  period: string;
  title: string;
  subtitle: string;
  color: string;
  bgLight: string;
  projects: Project[];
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
    projects: [
      {
        id: 'student-privilege',
        title: '学生特权 AB 实验',
        description: '负责学生特权 AB 实验方案与指标体系设计，搭建全链路转化漏斗监控看板',
        responsibilities: [
          {
            label: '实验设计',
            detail: '设计 AB 实验方案，搭建全链路转化漏斗监控看板',
          },
          {
            label: '数据分析',
            detail: '完成分群分端与补贴区间异质性分析，识别高响应人群及最优补贴区间',
          },
          {
            label: '策略落地',
            detail: '支撑策略推全与精细化投放，提升学生用户完单量',
          },
        ],
        impacts: [
          { metric: '+38%', description: '完单量显著增量', key: 'hellobike-1' },
        ],
      },
      {
        id: 'station-analysis',
        title: '场站接完率分析',
        description: '围绕火箭班低接完率问题开展多维归因分析',
        responsibilities: [
          {
            label: '问题定位',
            detail: '结合用户调研与取消用户画像定位夜间价格冲突问题',
          },
          {
            label: '竞品对标',
            detail: '对标竞品定价与承接机制，提出新增品类与调价组合方案',
          },
        ],
        impacts: [
          { metric: '+5%', description: '预计接完率提升', key: 'hellobike-2' },
        ],
      },
      {
        id: 'pet-travel',
        title: '携宠出行优化',
        description: '拆解携宠订单结构与价敏，构建司乘画像',
        responsibilities: [
          {
            label: '用户画像',
            detail: '构建司乘画像，识别拒单与取消主因',
          },
          {
            label: '策略建议',
            detail: '提出针对性优化建议，改善携宠出行体验',
          },
        ],
        impacts: [
          { metric: '+5%', description: '发完率提升', key: 'hellobike-3' },
        ],
      },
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
    projects: [
      {
        id: 'promotion-ops',
        title: 'S 级大促运营',
        description: '深度参与 4 场 S 级节点大促全链路运营',
        responsibilities: [
          {
            label: '招商选品',
            detail: '与销售团队对接，动员商家提供优质供给，保障招商选品结构及资源位置配',
          },
          {
            label: '活动协调',
            detail: '协调多方资源推动活动机制迭代，确保活动 GMV 达成率 100%',
          },
        ],
        impacts: [
          { metric: '100%', description: '活动 GMV 达成率', key: 'meituan-1' },
        ],
      },
      {
        id: 'channel-ops',
        title: '渠道分析与运营',
        description: '分析渠道用户画像和关键用户点击转化链路',
        responsibilities: [
          {
            label: '渠道分析',
            detail: '分析渠道用户画像和关键用户点击转化链路，识别核心卡点，输出渠道分析报告并提出优化建议',
          },
          {
            label: '策略落地',
            detail: '推动落地差异化策略，联动渠道方新增推广位，协调外部资源落地 2 场节点活动，提升渠道价值',
          },
        ],
        impacts: [
          { metric: '+200pp', description: '日均订单提升', key: 'meituan-2' },
        ],
      },
      {
        id: 'data-infra',
        title: '数据基建',
        description: '独立搭建商品交易、券转化、交易人群画像看板',
        responsibilities: [
          {
            label: '看板搭建',
            detail: '独立搭建商品交易、券转化、交易人群画像 3 张看板，满足数据周度监控需要与异动排查',
          },
          {
            label: '商务拓展',
            detail: '调研 2 家潜在渠道，评估渠道供给特性、DAU 与用户匹配度，推动合作模式设计并完成试点落地',
          },
        ],
        impacts: [
          { metric: '3张', description: '数据看板搭建', key: 'meituan-3' },
        ],
      },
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
    projects: [
      {
        id: 'fee-calculation',
        title: '费率测算 SOP',
        description: '使用 SQL 和 Excel 测算商家返利、费率和补贴数据',
        responsibilities: [
          {
            label: '数据测算',
            detail: '使用 SQL 和 Excel 精准测算商家返利、费率和补贴等关键数据',
          },
          {
            label: '流程优化',
            detail: '撰写并优化 6 份 SOP，显著提升日常运营效率',
          },
        ],
        impacts: [
          { metric: '+50%', description: '运营提效', key: 'dewu-1' },
        ],
      },
      {
        id: 'price-monitor',
        title: '调价监控体系',
        description: '设计调价商家流失指标体系并搭建智能监控看板',
        responsibilities: [
          {
            label: '指标设计',
            detail: '设计调价商家流失指标体系，搭建可视化监控看板',
          },
          {
            label: '智能预警',
            detail: '监控 4 类调价场景的异常波动并设置预警，实现周度智能监控',
          },
        ],
        impacts: [
          { metric: '4类', description: '调价场景监控', key: 'dewu-2' },
        ],
      },
      {
        id: 'merchant-ops',
        title: '商家运营支持',
        description: '参与商家调研，为费率策略优化提供决策依据',
        responsibilities: [
          {
            label: '商家调研',
            detail: '参与 100+ 商家调研，梳理招商流程与产品问题',
          },
          {
            label: 'ROI 分析',
            detail: '分析 ROI 与流失情况，支撑费率策略优化',
          },
        ],
        impacts: [
          { metric: '100+', description: '商家调研样本', key: 'dewu-3' },
        ],
      },
    ],
  },
];

export function ExperienceSection() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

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

        {/* Experiences */}
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              {/* Company Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${exp.color} rounded-xl flex items-center justify-center text-white shadow-md shrink-0`}
                  >
                    <span className="text-xl">{exp.logo}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold">{exp.company}</h3>
                      <span className={`px-2 py-0.5 ${exp.bgLight} rounded text-xs font-medium`}>
                        {exp.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{exp.subtitle}</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-violet-500" />
                  <h4 className="text-sm font-semibold">核心项目</h4>
                </div>
                
                <div className="grid gap-4">
                  {exp.projects.map((project) => (
                    <div
                      key={project.id}
                      className={`border-2 rounded-xl transition-all duration-200 ${
                        expandedProject === project.id
                          ? `border-transparent shadow-lg ring-2 ring-violet-400/40 ${exp.bgLight}`
                          : 'border-border hover:border-transparent hover:shadow-md'
                      }`}
                    >
                      {/* Project Header */}
                      <button
                        onClick={() => setExpandedProject(
                          expandedProject === project.id ? null : project.id
                        )}
                        className="w-full p-4 text-left"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h5 className="font-semibold mb-1 flex items-center gap-2">
                              <span className={`w-2 h-2 bg-gradient-to-br ${exp.color} rounded-full`} />
                              {project.title}
                            </h5>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            {/* Impact badges */}
                            <div className="flex flex-wrap gap-1.5">
                              {project.impacts.map((impact) => (
                                <span
                                  key={impact.key}
                                  className={`px-2 py-0.5 bg-gradient-to-r ${exp.color} text-white rounded text-xs font-bold`}
                                >
                                  {impact.metric}
                                </span>
                              ))}
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 text-muted-foreground transition-transform ${
                                expandedProject === project.id ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                        </div>
                      </button>

                      {/* Project Details */}
                      {expandedProject === project.id && (
                        <div className="px-4 pb-4 pt-2 border-t border-border/50">
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Responsibilities */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Target className="w-4 h-4 text-violet-500" />
                                <h6 className="text-sm font-semibold">核心职责</h6>
                              </div>
                              <div className="space-y-3">
                                {project.responsibilities.map((resp, idx) => (
                                  <div key={idx} className="pl-3 border-l-2 border-violet-300">
                                    <p className="text-sm font-medium text-foreground mb-0.5">
                                      {resp.label}
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                      {resp.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Impacts */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <TrendingUp className="w-4 h-4 text-pink-500" />
                                <h6 className="text-sm font-semibold">核心成果</h6>
                              </div>
                              <div className="space-y-3">
                                {project.impacts.map((impact) => (
                                  <div
                                    key={impact.key}
                                    className="p-3 bg-white/60 rounded-lg"
                                  >
                                    <span
                                      className={`text-2xl font-bold bg-gradient-to-br ${exp.color} bg-clip-text text-transparent`}
                                    >
                                      {impact.metric}
                                    </span>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {impact.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
