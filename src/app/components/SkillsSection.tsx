import { useState } from 'react';
import {
  Database,
  BarChart2,
  FlaskConical,
  Brain,
  Users,
  Search,
  Zap,
  Award,
} from 'lucide-react';

const skillCategories = [
  {
    icon: Database,
    title: 'SQL / 数据分析',
    level: '精通',
    description: 'Excel、SQL、Tableau、Python 数据处理与分析',
    color: 'from-blue-500 to-indigo-500',
    tags: ['SQL', 'Excel', 'Tableau', 'Python'],
  },
  {
    icon: BarChart2,
    title: 'A/B 实验',
    level: '精通',
    description: 'A/B 实验设计与分析、异动分析、指标体系搭建',
    color: 'from-violet-500 to-purple-600',
    tags: ['AB Testing', '漏斗分析', '指标体系'],
  },
  {
    icon: Users,
    title: '用户增长运营',
    level: '精通',
    description: '用户画像分析、渠道运营、增长策略设计',
    color: 'from-pink-500 to-rose-500',
    tags: ['用户增长', '渠道运营', '用户画像'],
  },
  {
    icon: FlaskConical,
    title: 'Python 数据科学',
    level: '熟练',
    description: 'Pandas 数据处理、LDA 主题分析、多元线性回归建模',
    color: 'from-green-500 to-emerald-500',
    tags: ['Python', 'Pandas', '数学建模'],
  },
  {
    icon: Search,
    title: '用户调研方法',
    level: '精通',
    description: '问卷调研、用户访谈、竞品调研、Xmind、ProcessOn',
    color: 'from-orange-400 to-amber-500',
    tags: ['用户访谈', '问卷调研', '竞品分析'],
  },
  {
    icon: Brain,
    title: 'AI 工具应用',
    level: '熟练',
    description: 'Claude / GPT Prompt 工程，Vibe Coding，n8n 自动化',
    color: 'from-cyan-500 to-blue-500',
    tags: ['Claude', 'Vibe Coding', 'n8n'],
  },
];

const roleTags = [
  { label: '商业分析', color: 'bg-violet-100 text-violet-700' },
  { label: 'Growth Hacker', color: 'bg-pink-100 text-pink-700' },
  { label: '数据驱动', color: 'bg-blue-100 text-blue-700' },
  { label: '渠道运营', color: 'bg-orange-100 text-orange-700' },
  { label: '策略运营', color: 'bg-green-100 text-green-700' },
  { label: '用户增长', color: 'bg-cyan-100 text-cyan-700' },
  { label: 'BA @ ECNU', color: 'bg-indigo-100 text-indigo-700' },
  { label: 'AI Native', color: 'bg-rose-100 text-rose-700' },
];

const certificates = [
  { name: 'CET-6 证书', type: '语言能力' },
  { name: '大学生"互联网+"大赛省级铜奖', type: '竞赛获奖' },
  { name: '玛氏箭牌"垃圾投进趣"华东区域优秀奖', type: '竞赛获奖' },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full mb-4">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Skills & Expertise</span>
          </div>
          <h2 className="mb-3">技能特长</h2>
          <p className="text-muted-foreground text-sm">
            数据 × 运营 × 产品的复合能力体系
          </p>
        </div>

        <div className="mb-12">
          <h3 className="mb-5 text-center">角色标签</h3>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {roleTags.map((tag) => (
              <span
                key={tag.label}
                className={`px-3.5 py-1.5 ${tag.color} rounded-full text-sm hover:scale-105 transition-transform cursor-default`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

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

                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-accent/60 rounded text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold">证书与奖项</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-yellow-600" />
                  <span className="text-xs text-yellow-600">{cert.type}</span>
                </div>
                <p className="text-sm font-medium text-foreground">{cert.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
