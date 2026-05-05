import { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Database, BarChart2, FlaskConical, Brain, Users, Search, Zap } from 'lucide-react';

const radarData = [
  { skill: 'SQL / 数据', value: 90 },
  { skill: 'A/B 实验', value: 88 },
  { skill: '运营增长', value: 90 },
  { skill: 'Python', value: 78 },
  { skill: '用户调研', value: 85 },
  { skill: '指标体系', value: 88 },
];

const skillCategories = [
  {
    icon: Database,
    title: 'SQL / 数据分析',
    level: 'Proficient',
    description: '复杂查询、窗口函数；异动分析与指标体系搭建',
    color: 'from-blue-500 to-indigo-500',
    tags: ['SQL', 'Excel', 'Tableau'],
  },
  {
    icon: BarChart2,
    title: 'A/B 实验',
    level: 'Proficient',
    description: '实验方案设计、假设验证、分群分端异质性分析',
    color: 'from-violet-500 to-purple-600',
    tags: ['AB Testing', '漏斗分析', '指标体系'],
  },
  {
    icon: Users,
    title: '用户增长运营',
    level: 'Proficient',
    description: 'AARRR 模型、渠道运营、精准投放、大促全链路',
    color: 'from-pink-500 to-rose-500',
    tags: ['用户增长', '渠道运营', 'GMV'],
  },
  {
    icon: FlaskConical,
    title: 'Python 数据科学',
    level: 'Intermediate',
    description: 'Pandas 数据处理、LDA 主题分析、多元线性回归建模',
    color: 'from-green-500 to-emerald-500',
    tags: ['Python', 'Pandas', '数学建模'],
  },
  {
    icon: Search,
    title: '用户调研方法',
    level: 'Proficient',
    description: '问卷设计、用户访谈、竞品调研、用户画像构建',
    color: 'from-orange-400 to-amber-500',
    tags: ['用户访谈', '问卷调研', '竞品分析'],
  },
  {
    icon: Brain,
    title: 'AI 工具应用',
    level: 'Intermediate',
    description: 'Claude / GPT Prompt 工程，Vibe Coding，n8n 自动化',
    color: 'from-cyan-500 to-blue-500',
    tags: ['Claude', 'Vibe Coding', 'n8n'],
  },
];

const roleTags = [
  { label: 'Business Analyst', color: 'bg-violet-100 text-violet-700' },
  { label: 'Growth Hacker', color: 'bg-pink-100 text-pink-700' },
  { label: 'Data-Driven', color: 'bg-blue-100 text-blue-700' },
  { label: '渠道运营', color: 'bg-orange-100 text-orange-700' },
  { label: '策略运营', color: 'bg-green-100 text-green-700' },
  { label: '用户增长', color: 'bg-cyan-100 text-cyan-700' },
  { label: 'BA @ ECNU', color: 'bg-indigo-100 text-indigo-700' },
  { label: 'AI Native', color: 'bg-rose-100 text-rose-700' },
];

const coreStrengths = [
  {
    title: '核心优势',
    content: '三段用增实战经验（哈啰/美团/得物），具备从数据采集、指标体系搭建到增长策略落地的全链路能力',
  },
  {
    title: '技术栈',
    content: 'SQL · Excel · Tableau · Python · A/B 实验 · 异动分析 · Xmind · ProcessOn',
  },
  {
    title: 'AI 赋能',
    content: 'GenAI + STEAM 教育研究背景 · Vibe Coding 实践 · n8n 自动化工作流 · Claude/GPT 深度使用',
  },
];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<'overview' | 'details'>('overview');

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full mb-4">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Skills & Expertise</span>
          </div>
          <h2 className="mb-3">技能箱</h2>
          <p className="text-muted-foreground text-sm">
            数据 × 运营 × 产品的复合能力体系
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-3 mb-12">
          {(['overview', 'details'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl text-sm transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow'
                  : 'bg-accent text-foreground hover:bg-accent/80'
              }`}
            >
              {tab === 'overview' ? '候选人画像' : '技能详情'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="mb-5">角色标签</h3>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {roleTags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`px-3.5 py-1.5 ${tag.color} rounded-full text-sm hover:scale-105 transition-transform cursor-default`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <div className="space-y-3">
                {coreStrengths.map((item) => (
                  <div key={item.title} className="p-4 bg-accent/30 rounded-xl">
                    <h4 className="mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="mb-4 text-center">能力雷达图</h3>
              <ResponsiveContainer width="100%" height={360}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: 'var(--muted-foreground)', fontSize: 9 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.35}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillCategories.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className="group p-5 bg-card border border-border rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div
                    className={`w-11 h-11 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mb-4 shadow`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h4 className="mb-1">{skill.title}</h4>

                  <span className="inline-block px-2.5 py-0.5 bg-accent rounded-full text-xs mb-3">
                    {skill.level}
                  </span>

                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{skill.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-accent/60 rounded text-xs text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
