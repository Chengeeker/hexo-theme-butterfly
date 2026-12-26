'use strict'

hexo.extend.filter.register('after_render:html', (html) => {
  const theme = hexo.theme.config || {}
  if (!theme.seamless_wallpaper && !(theme.apps_center && theme.apps_center.enable)) {
    return html
  }

  let headInject = ''

  if (theme.seamless_wallpaper) {
    const bgUrl = typeof theme.background === 'string' && /^https?:\/\//i.test(theme.background)
      ? theme.background
      : ''
    const preload = bgUrl
      ? `<link rel="preload" as="image" href="${bgUrl}">`
      : ''
    const fallbackBg = theme.seamless_wallpaper_fallback_bg || '#101218'
    headInject += `<style data-butterfly-custom="seamless-wallpaper">
@view-transition{navigation:auto}
html{background:${fallbackBg}!important}
body{background:transparent!important}
#web_bg{z-index:-1!important;background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important;background-attachment:fixed!important;animation:none!important;-webkit-animation:none!important;opacity:1!important}
#page-header,#page-header.full_page{animation:none!important;-webkit-animation:none!important;opacity:1!important}
#page-header.full_page,#page-header.not-home-page,#footer{background-color:transparent!important;background-image:none!important}
#page-header.full_page::before,#page-header.not-home-page::before,#footer::before{background-color:transparent!important}
#recent-posts.masonry .recent-post-item{box-sizing:border-box!important}
</style>${preload}`
  }

  if (theme.apps_center && theme.apps_center.enable) {
    const root = (hexo.config.root || '/').replace(/\/$/, '')
    headInject += `<link rel="stylesheet" href="${root}/css/_custom/apps-center.css">`
  }

  if (!headInject) return html
  return html.replace('</head>', `${headInject}</head>`)
})
