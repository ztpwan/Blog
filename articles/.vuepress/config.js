```javascript
module.exports = {
  title: '李苒晴学习社',
  description: '我们旨在为用户提供有价值的知识服务，让大家花最少的时间，高效便捷地获得所需要的知识内容，提升自身的技能和素养！倘大的世界，只希望在学习的道路上伴你左右。',
  base: '/',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '技术教程', link: '/tutorials/' },
      { text: '学习笔记', link: '/notes/' },
      { text: '关于我们', link: '/about/' }
    ],
    sidebar: 'auto',
    lastUpdated: true
  },
  markdown: {
    lineNumbers: true
  }
}
```
