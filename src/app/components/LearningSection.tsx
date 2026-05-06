import { useState } from 'react';
import { BookOpen, Code2, Sparkles, ExternalLink, Bot, Workflow, Globe, Heart, Share2, Star, Bookmark, Eye, FileSearch, FlaskConical } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const vibeCodingProjects = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    desc: '用 Vibe Coding + Figma Make 构建的这个交互式简历 SPA，含 AI 岗位匹配器、项目展示卡片等交互。',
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

const researchProjects = [
  {
    id: 'covid-research',
    title: '基于网络挖掘的新冠感染时空演化规律研究',
    period: '2023.03 - 2023.06',
    institution: '中国石油大学',
    description: '运用 Python 对数十万条文本数据进行清洗、LDA 主题分析，绘制时空演化，使用多元线性回归等方法建立监测模型。',
    tags: ['Python', 'LDA', '数学建模'],
    color: 'from-green-500 to-emerald-500',
    icon: FlaskConical,
  },
  {
    id: 'cultural-research',
    title: '《数智时代上海文化新业态与新消费研究》',
    period: '2024.06 - 2024.08',
    institution: '华东师范大学',
    description: '设计问卷并采集和处理底稿数据，构建细分用户消费偏好画像，产出数智文化产品消费研究报告。',
    tags: ['用户调研', '数据分析', '案例研究'],
    color: 'from-orange-400 to-amber-500',
    icon: FileSearch,
  },
];

const xhsPosts = [
  {
    id: 1,
    title: '女生考研，你比想象中更厉害',
    likes: 3020,
    views: 49789,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    tag: '女性成长',
    tagColor: 'bg-rose-100 text-rose-600',
    desc: '分享了自己考研时打破性别偏见、勇于报考985并成功上岸的经历，鼓励女生要敢于追求更大的目标。',
  },
  {
    id: 2,
    title: '玛丽小贝回来后，才吃完晋江老总和hcb的瓜',
    likes: 129,
    views: 917,
    image: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    tag: '女性思考',
    tagColor: 'bg-pink-100 text-pink-600',
    desc: '为什么我们女生觉醒之后，越来越难忍受网文里的厌女词汇？因为我们真的累了。',
  },
  {
    id: 3,
    title: '江浙沪小镇游，谁能不爱高邮',
    likes: 79,
    views: 11718,
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80',
    tag: '生活记录',
    tagColor: 'bg-orange-100 text-orange-600',
    desc: '分享在江浙沪周边的旅行见闻和生活感悟，文笔细腻。',
  },
];

export function LearningSection() {
  const [activeSection, setActiveSection] = useState<'ai' | 'xhs'>('ai');

  return (
    <section id="learning" className="py-24 px-4 sm:px-6 lg:px-8 bg-accent/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-full mb-4">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm">Learning & Exploration</span>
          </div>
          <h2 className="mb-3">学习与探索</h2>
          <p className="text-muted-foreground text-sm">持续学习，用 AI 赋能个人成长</p>
        </div>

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
            小红书 @talia
          </button>
        </div>

        {activeSection === 'ai' && (
          <div>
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
                          ✨ 本网站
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

            <div className="mt-8">
              <div className="flex items-center gap-2 mb-6">
                <FlaskConical className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-semibold">相关研究项目</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {researchProjects.map((project) => {
                  const Icon = project.icon;
                  return (
                    <div
                      key={project.id}
                      className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${project.color} rounded-xl flex items-center justify-center shadow shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{project.title}</h4>
                          <p className="text-xs text-muted-foreground">{project.institution} · {project.period}</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-accent border border-border rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'xhs' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-rose-200">
                  <ImageWithFallback
                    src="/avatar.jpg"
                    alt="talia"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">@talia</h3>
                  <p className="text-xs text-muted-foreground italic">看见，她</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-rose-50 rounded-xl">
                  <p className="font-bold text-lg text-rose-500">10</p>
                  <p className="text-xs text-muted-foreground">笔记</p>
                </div>
                <div className="text-center p-3 bg-rose-50 rounded-xl">
                  <p className="font-bold text-lg text-rose-500">42</p>
                  <p className="text-xs text-muted-foreground">粉丝</p>
                </div>
                <div className="text-center p-3 bg-rose-50 rounded-xl">
                  <p className="font-bold text-lg text-rose-500">4489</p>
                  <p className="text-xs text-muted-foreground">获赞收藏</p>
                </div>
              </div>

              <h4 className="font-semibold mb-3">内容方向</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {['✨ 女性成长', '🎬 影剧分享', '📷 生活记录', '📚 读书笔记'].map((topic) => (
                  <span key={topic} className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-full text-xs">
                    {topic}
                  </span>
                ))}
              </div>

              <div className="p-3 bg-accent/40 rounded-xl">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  📌 记录女性成长思考、影剧分享与生活见闻。<br />
                  欢迎搜索关注 <strong className="text-foreground">@talia</strong>
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">高赞笔记回顾</h4>
              <div className="space-y-4">
                {xhsPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="flex">
                      <div className="w-32 h-32 shrink-0">
                        <ImageWithFallback
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4 flex flex-col justify-between">
                        <div>
                          <span className={`inline-block px-2 py-0.5 ${post.tagColor} rounded-full text-xs mb-1`}>
                            {post.tag}
                          </span>
                          <h5 className="font-medium text-sm mb-1 line-clamp-2">{post.title}</h5>
                          <p className="text-xs text-muted-foreground line-clamp-2">{post.desc}</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {post.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-rose-400" />
                            {post.likes.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-100 rounded-xl">
                <p className="text-sm text-muted-foreground text-center">
                  搜索关注 <span className="text-rose-500 font-semibold">@talia</span> 获取更多内容
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
