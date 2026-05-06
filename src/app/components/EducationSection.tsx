import { GraduationCap, Award, BookOpen } from 'lucide-react';

const educationData = [
  {
    school: '华东师范大学',
    tag: '985 · 双一流',
    tagColor: 'bg-violet-100 text-violet-700',
    degree: '商业分析 · 硕士',
    period: '2023.09 - 2026.06',
    gradient: 'from-violet-500 to-pink-500',
    highlights: ['数据分析', 'A/B实验', '用户增长', '指标体系'],
  },
  {
    school: '中国石油大学',
    tag: '211 · 双一流',
    tagColor: 'bg-blue-100 text-blue-700',
    degree: '信息管理与信息系统 · 学士',
    period: '2019.09 - 2023.06',
    gradient: 'from-blue-500 to-cyan-500',
    highlights: ['信息系统', '数学建模', 'Python', '数据库'],
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full mb-4">
            <GraduationCap className="w-4 h-4" />
            <span className="text-sm">Education Background</span>
          </div>
          <h2 className="mb-3">教育背景</h2>
          <p className="text-muted-foreground text-sm">
            华东师范大学商业分析硕士 · 中国石油大学信息管理学士
          </p>
        </div>

        {/* Education cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Header with gradient */}
              <div className={`h-2 bg-gradient-to-r ${edu.gradient}`} />
              
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${edu.gradient} rounded-xl flex items-center justify-center shadow-md`}>
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold">{edu.school}</h3>
                      <span className={`px-2 py-0.5 ${edu.tagColor} rounded text-xs font-medium`}>
                        {edu.tag}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{edu.degree}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <BookOpen className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-accent rounded-full text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Awards section */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold">证书与奖项</h3>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: 'CET-6 证书', type: '语言能力' },
              { name: '大学生"互联网+"大赛', subtitle: '省级铜奖' },
              { name: '玛氏箭牌"垃圾投进趣"', subtitle: '华东区域优秀奖' },
            ].map((award, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-yellow-600" />
                  <span className="text-xs text-yellow-600">{award.type || '竞赛获奖'}</span>
                </div>
                <p className="text-sm font-medium text-foreground">{award.name}</p>
                {award.subtitle && (
                  <p className="text-xs text-muted-foreground">{award.subtitle}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
