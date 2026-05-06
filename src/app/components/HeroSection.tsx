import { useState } from 'react';
import { MapPin, Briefcase, Download, Mail, Phone, Github, Sparkles, TrendingUp, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MatchResult {
  category: string;
  score: number;
  reasoning: string;
}

const baseResults: MatchResult[] = [
  {
    category: '数据分析能力',
    score: 93,
    reasoning: 'SQL、Python、Tableau、A/B实验全栈掌握，具备从取数到洞察的完整分析链路',
  },
  {
    category: '运营增长思维',
    score: 91,
    reasoning: '哈啰/美团/得物三段用增经历，覆盖渠道运营、策略运营、商业分析全方向',
  },
  {
    category: '产品与业务 Sense',
    score: 86,
    reasoning: '全链路运营经验丰富，理解用户-场景-供给三角，具备产品迭代视角',
  },
  {
    category: 'AI 工具应用',
    score: 89,
    reasoning: 'GenAI + STEAM 教育研究背景，Vibe Coding 实践者，AI 原生工作方式',
  },
];

export function HeroSection() {
  const [jobDescription, setJobDescription] = useState('');
  const [matchResults, setMatchResults] = useState<MatchResult[] | null>(null);
  const [isMatching, setIsMatching] = useState(false);
  const [aiMode, setAiMode] = useState<'rule' | 'ai'>('rule');
  const [apiKey, setApiKey] = useState('');
  const [showApiConfig, setShowApiConfig] = useState(false);

  const handleRuleMatch = () => {
    if (!jobDescription.trim()) return;
    setIsMatching(true);
    setMatchResults(null);

    setTimeout(() => {
      const jdLower = jobDescription.toLowerCase();
      const results = baseResults.map((r) => {
        let delta = Math.floor(Math.random() * 6) - 2;
        if (jdLower.includes('数据') && r.category.includes('数据')) delta += 3;
        if ((jdLower.includes('运营') || jdLower.includes('增长')) && r.category.includes('运营')) delta += 3;
        if ((jdLower.includes('产品') || jdLower.includes('分析')) && r.category.includes('产品')) delta += 3;
        if ((jdLower.includes('ai') || jdLower.includes('人工智能')) && r.category.includes('AI')) delta += 3;
        return { ...r, score: Math.min(99, Math.max(70, r.score + delta)) };
      });
      setMatchResults(results);
      setIsMatching(false);
    }, 1800);
  };

  const handleAiMatch = async () => {
    if (!jobDescription.trim()) return;
    if (!apiKey) {
      setShowApiConfig(true);
      return;
    }
    
    setIsMatching(true);
    setMatchResults(null);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{
            role: 'system',
            content: `你是一个专业的HR招聘助手。请分析以下JD（职位描述），评估候选人匹配度。

候选人背景：
- 华东师范大学商业分析硕士（2026年毕业）
- 实习经历：哈啰（用增商业分析）、美团（用增渠道运营）、得物（策略运营）
- 技能：SQL、数据分析、A/B实验、用户增长、Python、用户调研、AI工具应用

请根据JD分析并返回JSON格式的匹配结果，格式如下：
{
  "results": [
    {"category": "能力类别", "score": 分数(0-100), "reasoning": "匹配理由"}
  ]
}

只返回JSON，不要其他内容。`
          }, {
            role: 'user',
            content: `请分析这个JD：\n${jobDescription}`
          }]
        })
      });

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setMatchResults(parsed.results);
      } else {
        handleRuleMatch();
      }
    } catch (error) {
      console.error('AI匹配失败，使用规则匹配:', error);
      handleRuleMatch();
    }
    
    setIsMatching(false);
  };

  const handleMatch = () => {
    if (aiMode === 'ai') {
      handleAiMatch();
    } else {
      handleRuleMatch();
    }
  };

  return (
    <section id="about" className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-white text-4xl font-bold overflow-hidden">
                <ImageWithFallback 
                  src="/avatar.jpg" 
                  alt="邱绮婷"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold">
              Hi, 我是{' '}
              <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                邱绮婷
              </span>
            </h1>
            
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              华东师范大学商业分析硕士，曾实习于哈啰、美团、得物，
              专注<strong className="text-foreground">用户增长与数据驱动决策</strong>。
              致力于成为兼具数据分析能力与业务增长思维的<strong className="text-foreground">复合型商业分析专家</strong>，
              运用 AI 工具赋能运营策略，实现业务增长目标。
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              <a href="mailto:775328380@qq.com" className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/60 rounded-full text-sm hover:bg-accent transition-colors">
                <Mail className="w-4 h-4 text-violet-500" />
                775328380@qq.com
              </a>
              <a href="tel:+8619121228193" className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/60 rounded-full text-sm hover:bg-accent transition-colors">
                <Phone className="w-4 h-4 text-pink-500" />
                +86 19121228193
              </a>
              <a href="https://github.com/harveyogoo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/60 rounded-full text-sm hover:bg-accent transition-colors">
                <Github className="w-4 h-4 text-blue-500" />
                harveyogoo
              </a>
              <a href="/邱绮婷-华东师范大学-硕士-profile.pdf" download className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-full text-sm hover:opacity-90 transition-opacity">
                <Download className="w-4 h-4" />
                下载简历
              </a>
            </div>

            <div className="flex justify-center flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-pink-400" />
                上海
              </div>
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-blue-400" />
                哈啰 / 美团 / 得物
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-violet-500" />
              <h3 className="text-lg font-semibold">AI 岗位匹配器</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              粘贴职位描述（JD），AI 分析你与岗位的匹配度
            </p>

            <div className="space-y-4">
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="请粘贴您想匹配的职位描述（JD）..."
                className="w-full h-20 px-4 py-3 bg-input-background border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400/50 text-sm"
              />

              <div className="flex items-center gap-4">
                <button
                  onClick={handleMatch}
                  disabled={isMatching || !jobDescription.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-xl text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isMatching ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      分析中...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      开始匹配
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-sm">
                  <button
                    onClick={() => setAiMode('rule')}
                    className={`px-3 py-1 rounded-full transition-colors ${aiMode === 'rule' ? 'bg-violet-100 text-violet-700' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    规则匹配
                  </button>
                  <button
                    onClick={() => setAiMode('ai')}
                    className={`px-3 py-1 rounded-full transition-colors ${aiMode === 'ai' ? 'bg-violet-100 text-violet-700' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    AI 智能匹配
                  </button>
                </div>
              </div>

              {showApiConfig && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <p className="text-sm text-yellow-700 mb-2">请输入 OpenAI API Key 以使用 AI 匹配功能：</p>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full px-3 py-2 border border-yellow-300 rounded-lg text-sm"
                  />
                  <button
                    onClick={() => setShowApiConfig(false)}
                    className="mt-2 text-sm text-yellow-600 underline"
                  >
                    取消
                  </button>
                </div>
              )}

              {matchResults && (
                <div className="space-y-3 mt-6">
                  <h4 className="text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-violet-500" />
                    匹配结果
                  </h4>
                  {matchResults.map((result, idx) => (
                    <div key={idx} className="p-4 bg-accent/30 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{result.category}</span>
                        <span className={`text-lg font-bold ${
                          result.score >= 90 ? 'text-green-500' :
                          result.score >= 80 ? 'text-violet-500' : 'text-muted-foreground'
                        }`}>
                          {result.score}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${
                            result.score >= 90 ? 'from-green-400 to-green-500' :
                            result.score >= 80 ? 'from-violet-400 to-pink-500' : 'from-gray-400 to-gray-500'
                          }`}
                          style={{ width: `${result.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{result.reasoning}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
