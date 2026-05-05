import { useState } from 'react';
import { Sparkles, TrendingUp, Send, MapPin, GraduationCap, Briefcase } from 'lucide-react';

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

  const handleMatch = () => {
    if (!jobDescription.trim()) return;
    setIsMatching(true);
    setMatchResults(null);

    setTimeout(() => {
      // Simulate JD-based scoring with minor variation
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

  const tags = ['BA @ ECNU', 'Growth Hacker', '数据驱动', '互联网运营'];

  return (
    <section id="about" className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero intro */}
        <div className="text-center mb-16">
          <div className="flex justify-center gap-2 flex-wrap mb-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/60 rounded-full text-sm"
              >
                <Sparkles className="w-3 h-3 text-violet-500" />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mb-3">
            Hi, 我是{' '}
            <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
              邱绮婷
            </span>
          </h1>

          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            华东师范大学商业分析硕士，曾实习于哈啰、美团、得物，
            专注<strong className="text-foreground">用户增长与数据驱动决策</strong>。
            热衷于将 AI 工具融入日常工作，打造数据 × 运营 × 产品的复合能力。
          </p>

          {/* Info pills */}
          <div className="flex justify-center flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-pink-400" />
              上海
            </div>
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-violet-400" />
              华东师范大学 · 商业分析硕士（2026.06 毕业）
            </div>
            <div className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-blue-400" />
              哈啰 / 美团 / 得物
            </div>
          </div>
        </div>

        {/* AI Matcher */}
        <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="leading-none mb-0.5">AI 岗位匹配器</h2>
              <p className="text-xs text-muted-foreground">粘贴 JD，即刻生成能力匹配度分析</p>
            </div>
          </div>

          <div className="space-y-4">
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="请粘贴您想匹配的职位描述（JD）..."
              className="w-full h-32 px-4 py-3 bg-input-background border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400/50 text-sm"
            />

            <button
              onClick={handleMatch}
              disabled={!jobDescription.trim() || isMatching}
              className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
            >
              {isMatching ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  AI 分析中...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  开始匹配
                </>
              )}
            </button>
          </div>

          {matchResults && (
            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="mb-5 text-base">能力匹配度分析</h3>
              <div className="grid gap-4">
                {matchResults.map((result) => (
                  <div
                    key={result.category}
                    className="p-4 bg-accent/30 rounded-xl"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">{result.category}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs text-white ${
                          result.score >= 90
                            ? 'bg-gradient-to-r from-violet-500 to-pink-500'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                        }`}
                      >
                        {result.score}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-1000 ease-out"
                        style={{ width: `${result.score}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">{result.reasoning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
