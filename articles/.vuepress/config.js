
module.exports = {
  title: '李苒晴学习社',
  description: '我们旨在为用户提供有价值的知识服务，让大家花最少的时间，高效便捷地获得所需要的知识内容，提升自身的技能和素养！倘大的世界，只希望在学习的道路上伴你左右。',
  base: '/',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '资源精选', link: '/resources/' },
      { text: '论坛附件代下', link: '/forum-download/' },
      { text: '业务合作', link: '/cooperation/' },
      { text: '号卡代理', link: '/card-agent/' },
      { text: '广告位', link: '/advertising/' }
    ],
    sidebar: 'auto',
    lastUpdated: true
  },
  markdown: {
    lineNumbers: true
  }
}
