import { useState } from 'react';
import { BookOpen, Code2, Sparkles, ExternalLink, Bot, Workflow, Globe, Heart, MessageCircle, Share2, Star, Bookmark } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Vibe Coding projects
const vibeCodingProjects = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    desc: '用 Vibe Coding + Figma Make 构建的这个交互式简历 SPA，含 AI 岗位匹配器、雷达图、动态展开卡片等交互。',
    tags: ['React', 'Tailwind', 'Figma Make', 'AI'],
    color: 'from-violet-500 to-pink-500',
    icon: Globe,
    image: 'https://images.unsplash.com/photo-1580863651276-3a1669b2e65a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    link: '#',
    highlight: true,
  },
  {
    id: 'dashboard',
    title: '数据看板生成器',
    desc: '借助 Claude 辅助编写 Python 数据可视化脚本，快速生成业务指标看板，无需手动调 matplotlib。',
    tags: ['Python', 'Claude', 'Recharts', 'Vibe Coding'],
    color: 'from-blue-500 to-cyan-500',
    icon: Code2,
    image: 'https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    link: '#',
    highlight: false,
  },
  {
    id: 'workflow',
    title: 'AI 自动化工作流',
    desc: '用 n8n 搭建内容摘要 + 定时推送工作流，连接 OpenAI API 实现每日信息汇总自动化。',
    tags: ['n8n', 'OpenAI', 'Automation', 'Workflow'],
    color: 'from-orange-400 to-rose-500',
    icon: Workflow,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    link: '#',
    highlight: false,
  },
];

// Xiaohongshu mock post data
const xhsPosts = [
  {
    id: 1,
    title: '实习复盘 | 哈啰顺风车 4 个月，我学会了什么',
    likes: 284,
    image: 'https://images.unsplash.com/photo-1738255654134-1877cb984a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
    tag: '职场成长',
    tagColor: 'bg-violet-100 text-violet-600',
  },
  {
    id: 2,
    title: '用 AI 工具写周报，效率提升 3 倍的方法论',
    likes: 512,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
    tag: 'AI 工具',
    tagColor: 'bg-blue-100 text-blue-600',
  },
  {
    id: 3,
    title: '大厂实习面试 | BA 方向常见题型整理',
    likes: 761,
    image: 'https://images.unsplash.com/photo-1613401648755-5e6d691537ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
    tag: '求职干货',
    tagColor: 'bg-pink-100 text-pink-600',
  },
  {
    id: 4,
    title: '硕士 in 上海｜备战秋招的日常记录',
    likes: 198,
    image: 'https://images.unsplash.com/photo-1774801935453-32c1e8b904e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&q=80',
    tag: '研究生日常',
    tagColor: 'bg-orange-100 text-orange-600',
  },
];

const xhsTopics = [
  { label: '职场成长', icon: '💼' },
  { label: 'AI 工具', icon: '🤖' },
  { label: '求职干货', icon: '📋' },
  { label: '研究生日常', icon: '📚' },
  { label: '数据分析', icon: '📊' },
];

export function LearningSection() {
  const [activeSection, setActiveSection] = useState<'ai' | 'xhs'>('ai');

  return (
    <section id="learning" className="py-24 px-4 sm:px-6 lg:px-8 bg-accent/20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-full mb-4">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm">Learning & Exploration</span>
          </div>
          <h2 className="mb-3">学习与探索</h2>
          <p className="text-muted-foreground text-sm">持续学习，用 AI 赋能个人成长</p>
        </div>

        {/* Section switcher */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveSection('ai')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
              activeSection === 'ai'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow'
                : 'bg-background border border-border hover:bg-accent'
            }`}
          >
            <Bot className="w-4 h-4" />
            AI 学习 &amp; Vibe Coding
          </button>
          <button
            onClick={() => setActiveSection('xhs')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
              activeSection === 'xhs'
                ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow'
                : 'bg-background border border-border hover:bg-accent'
            }`}
          >
            <span className="w-4 h-4 flex items-center justify-center">📕</span>
            小红书运营
          </button>
        </div>

        {/* ── AI & Vibe Coding ── */}
        {activeSection === 'ai' && (
          <div>
            {/* Intro */}
            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 rounded-2xl mb-10">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="mb-1">我的 AI 学习路径</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  从 Prompt Engineering 入门，到 Vibe Coding 用 AI 搭建完整产品，
                  再到 n8n 工作流自动化——我相信 AI Native 的工作方式是未来职场的核心竞争力。
                  这里展示了我在 AI 工具应用与 Vibe Coding 方向的实践作品。
                </p>
              </div>
            </div>

            {/* Project cards - masonry style */}
            <div className="grid md:grid-cols-3 gap-5">
              {vibeCodingProjects.map((proj) => {
                const Icon = proj.icon;
                return (
                  <div
                    key={proj.id}
                    className={`group bg-card border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all ${
                      proj.highlight ? 'border-violet-300 ring-1 ring-violet-200' : 'border-border'
                    }`}
                  >
                    {/* Image */}
                    <div className="relative h-40 overflow-hidden">
                      <ImageWithFallback
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div
                        className={`absolute top-3 left-3 w-8 h-8 bg-gradient-to-br ${proj.color} rounded-lg flex items-center justify-center shadow`}
                      >
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      {proj.highlight && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 bg-violet-500 text-white text-xs rounded-full">
                          ✨ 本站
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <h4 className="mb-2">{proj.title}</h4>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{proj.desc}</p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {proj.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-accent rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={proj.link}
                        className="inline-flex items-center gap-1.5 text-sm text-violet-500 hover:text-violet-700 transition-colors"
                      >
                        查看作品
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Academic card */}
            <div className="mt-8 bg-card border border-border rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shrink-0 shadow">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="mb-1">硕士学位论文</h3>
                  <p className="text-sm text-muted-foreground">华东师范大学 · 商业分析 · 2026</p>
                </div>
              </div>
              <h4 className="mb-3">《生成式 AI 赋能 STEAM 教育的应用研究》</h4>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                研究生成式 AI（GenAI）技术在 STEAM 教育场景中的落地路径，通过问卷调研与实验设计验证 AI 工具对学生创造力与学习效能的正向影响，沉淀 AI × 教育的方法论框架。
              </p>
              <div className="grid sm:grid-cols-3 gap-3 mb-5">
                {[
                  { stat: '500+', label: '调研 STEAM 教师与学生' },
                  { stat: 'GenAI', label: '辅助教学实验方案' },
                  { stat: 'LDA', label: 'Python 文本主题分析' },
                ].map((item) => (
                  <div key={item.stat} className="p-3 bg-orange-50 rounded-xl text-center">
                    <p className="text-sm text-orange-600 mb-0.5">{item.stat}</p>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['GenAI', 'STEAM', 'Education Research', 'Python', 'LDA'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-accent border border-border rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Xiaohongshu ── */}
        {activeSection === 'xhs' && (
          <div>
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Left: Profile card */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-md sticky top-20">
                  {/* Cover banner */}
                  <div className="h-24 bg-gradient-to-r from-red-400 via-rose-400 to-pink-400" />

                  <div className="px-6 pb-6">
                    {/* Avatar */}
                    <div className="-mt-8 mb-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-pink-500 border-4 border-white flex items-center justify-center text-white shadow-md">
                        <span className="text-xl">绮</span>
                      </div>
                    </div>

                    <h3 className="mb-0.5">harveygogoo</h3>
                    <p className="text-xs text-muted-foreground mb-4">
                      BA @ ECNU | 数据 × 运营 × AI | 记录成长
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-5">
                      {[
                        { value: '持续更新', label: '笔记' },
                        { value: '成长中', label: '粉丝' },
                        { value: '真实分享', label: '获赞' },
                      ].map((item) => (
                        <div key={item.label} className="text-center p-2 bg-rose-50 rounded-xl">
                          <p className="text-xs text-rose-500 mb-0.5">{item.value}</p>
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Topics */}
                    <h4 className="mb-3">内容方向</h4>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {xhsTopics.map((topic) => (
                        <span
                          key={topic.label}
                          className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-xs"
                        >
                          <span>{topic.icon}</span>
                          {topic.label}
                        </span>
                      ))}
                    </div>

                    <div className="p-3 bg-accent/40 rounded-xl">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        📌 记录大厂实习复盘、AI 工具实践心得、求职干货与研究生日常。
                        内容持续更新中，欢迎搜索 <strong className="text-foreground">harveygogoo</strong> 找到我。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Post grid */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between mb-5">
                  <h3>近期笔记预览</h3>
                  <span className="text-xs text-muted-foreground px-3 py-1 bg-background border border-border rounded-full">
                    内容持续更新 🔄
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {xhsPosts.map((post) => (
                    <div
                      key={post.id}
                      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <ImageWithFallback
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <span
                          className={`absolute top-2.5 left-2.5 px-2 py-0.5 ${post.tagColor} rounded-full text-xs`}
                        >
                          {post.tag}
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-sm mb-3 leading-snug line-clamp-2">{post.title}</p>
                        <div className="flex items-center justify-between text-muted-foreground">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="flex items-center gap-1">
                              <Heart className="w-3 h-3 text-red-400" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3 h-3" />
                              评论
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Bookmark className="w-3.5 h-3.5 hover:text-red-400 transition-colors" />
                            <Share2 className="w-3.5 h-3.5 hover:text-red-400 transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-6 p-5 bg-gradient-to-r from-red-50 to-rose-50 border border-red-100 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-rose-500 rounded-xl flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="mb-0.5">关注我的小红书</h4>
                      <p className="text-xs text-muted-foreground">
                        搜索 <span className="text-red-500">harveygogoo</span>，获取最新内容更新
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}