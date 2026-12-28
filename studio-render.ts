import { readFileSync } from 'node:fs'
import { services, projects, type Entry } from './studio-pages'

const brand = 'Dywebix Technologies'
const site = 'https://dywebix.vercel.app'
const css = readFileSync('studio.css','utf8')
const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const catalog = [...services,...projects]
const project = (e:Entry) => projects.includes(e)
const pathOf = (e:Entry) => '/' + (project(e)?'case-studies':'services') + '/' + e.slug + '/'
const number = (i:number) => String(i+1).padStart(2,'0')
const logo = site+'/dywebix-logo.png'
const organization = {'@type':'Organization','@id':site+'/#organization',name:brand,url:site+'/',logo}
const setNames = ['Services','Case studies']
const headings = ['Web and software services','Project case studies']
const intros = ['Compare website design, e-commerce, hosting, UI/UX and software development services from Dywebix Technologies in Salem, Tamil Nadu.','Explore how Dywebix Technologies approached a business assessment platform, an antique shop portfolio and a website with a delivery deadline.']
const paths = ['/services/','/case-studies/']

function visual(e:Entry | undefined, kind:number) {
  const n=e?catalog.indexOf(e):kind
  const row=(x:number,y:number,w:number,h:number,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="white" opacity="${opacity}"/>`
  const cards=(count:number,w:number,h:number,dy:number)=>Array.from({length:count},(_,i)=>row(44+i*(w+9),dy,w,h,.25)+row(44+i*(w+9),dy+h+10,w*.75,5)).join('')
  let content=row(44,80,134,12)+row(44,105,95,9,.7)+row(44,148,78,25)+row(197,79,80,96,.22)
  let caption='Website layout'
  if([1,3,9].includes(n)){
    content=cards(3,72,72,75)+row(44,176,105,7,.55)+row(213,170,60,18)
    caption=n===1?'Product catalogue':'Collection layout'
  } else if([2,5,8].includes(n)){
    content=row(44,76,44,108,.25)+row(101,76,174,37,.25)+[0,1,2].map(i=>row(103,130+i*20,103-i*13,6)+row(240,130+i*20,34,6,.6)).join('')
    caption='Dashboard layout'
  } else if([6,7].includes(n)){
    content='<path d="M75 103H157V158H238V103" stroke="white" stroke-width="2" fill="none"/>'+row(44,85,62,36)+row(125,140,64,36)+row(207,85,62,36)
    caption='Connected systems'
  } else if(n===4) content=row(89,83,142,13)+row(66,110,188,6,.6)+row(81,125,158,6,.6)+row(121,153,78,24)
  return `<figure><svg viewBox="0 0 320 238" aria-hidden="true"><rect x="23" y="29" width="274" height="178" rx="12" fill="#08357a" fill-opacity=".46" stroke="#fff" stroke-width="1.5"/><path d="M23 59H297" stroke="#accfff"/><circle cx="42" cy="44" r="3" fill="white"/><circle cx="53" cy="44" r="3" fill="white"/><circle cx="64" cy="44" r="3" fill="white"/>${content}</svg><figcaption>${caption} · Illustration</figcaption></figure>`
}

function tiles(entries:Entry[]){
  return '<div class="grid">'+entries.map(e=>`<a class="tile" href="${pathOf(e)}"><span class="label">${project(e)?'Case study':'Service'} / ${number((project(e)?projects:services).indexOf(e))}</span><h3>${escape(e.title)}</h3><p>${escape(e.summary)}</p><b>${project(e)?'Read case study':'Explore service'} →</b></a>`).join('')+'</div>'
}

function render(kind:number,e?:Entry){
  const study=kind===1
  const path=e?pathOf(e):paths[kind]
  const url=site+path
  const heading=e?.title??headings[kind]
  const title=heading+(study?(e&&heading.length<31?' | Case Study':''):' in Salem')+' | '+brand
  const description=e?.summary??intros[kind]
  const intro=e?.intro??intros[kind]
  const related=e?e.related.map(key=>{
    const entry=catalog.find(item=>item.slug===key)
    if(!entry) throw new Error('Unknown related page '+key)
    return entry
  }):(study?projects:services)
  const crumbs=[['Home','/'],[setNames[kind],paths[kind]]]
  if(e) crumbs.push([heading,path])
  const chat='https://wa.me/919677834067?text='+encodeURIComponent('Hi Dywebix Technologies, I would like to discuss '+(study?'a project similar to ':'')+heading+'.')
  const entity=e?(study?{'@type':'Article',headline:heading,author:organization,publisher:organization,mainEntityOfPage:url,description,url}:
    {'@type':'Service',name:heading,serviceType:heading,provider:organization,areaServed:{'@type':'City',name:'Salem, Tamil Nadu, India'},description,url}):
    {'@type':'CollectionPage',name:heading,url,description,mainEntity:{'@type':'ItemList',itemListElement:related.map((r,i)=>({'@type':'ListItem',position:i+1,url:site+pathOf(r),name:r.title}))}}
  const schema={'@context':'https://schema.org','@graph':[entity,{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:site+p}))}]}
  return `<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}"><link rel="icon" href="/dywebix-logo.png">
<meta property="og:type" content="${study&&e?'article':'website'}"><meta property="og:url" content="${url}">
<meta property="og:site_name" content="${brand}"><meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${logo}">
<meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<style>${css}</style></head><body>
<header class="wrap"><a href="/" class="brand" aria-label="Dywebix Technologies home"><span class="logo"></span><span>Dywebix<small>Technologies</small></span></a>
<nav aria-label="Main"><a href="/services/">Services</a><a href="/case-studies/">Case studies</a><a class="pill" href="#contact">Enquire →</a></nav></header>
<main><div class="hero"><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb">${crumbs.map(([n,p])=>p===path?`<span aria-current="page">${escape(n)}</span>`:`<a href="${p}">${escape(n)}</a>`).join(' / ')}</nav>
<div class="lead"><div><div class="label">${study?'Dywebix Technologies / Project work':'Salem, Tamil Nadu / '+brand}</div>
<h1>${escape(heading)}</h1><p>${escape(intro)}</p>
<div class="actions"><a class="pill" href="#details">${e?(study?'Read the case study':'See what’s included'):'Browse '+setNames[kind].toLowerCase()} ↓</a>
${e?.external?`<a href="${e.external}">Visit the platform →</a>`:'<a href="#contact">Discuss a project →</a>'}</div></div>
${visual(e,kind)}</div></div></div>
<div class="wrap">
${e?`<section id="details" class="story"><div><div class="label">${study?'Project notes':'Scope'}</div><h2>${study?'Inside the project':'What’s included'}</h2></div>
<div>${e.sections.map(([h,b],i)=>`<div class="step"><span class="num">${number(i)}</span><div><h3>${escape(h)}</h3><p>${escape(b)}</p></div></div>`).join('')}
${e.faq?`<details><summary>${escape(e.faq[0])}</summary><p>${escape(e.faq[1])}</p></details>`:''}</div></section>`:''}
<section class="next" ${e?'':'id="details"'}><h2>${e?(study?'Related services':'Explore related work'):setNames[kind]}</h2>${tiles(related)}</section>
<section class="contact" id="contact"><h2>Tell us about your project</h2><p>${escape(e?.prompt??'Tell our Salem team what you want to build, who will use it and when you would like to launch.')}</p>
<div class="actions"><a class="pill" href="${chat}">Chat on WhatsApp →</a><a href="tel:+916369109974">Call +91 63691 09974</a></div></section></div></main>
<footer class="bottom wrap"><a href="/">Dywebix Technologies</a><a href="/services/">All services</a><a href="/case-studies/">All case studies</a><span>Salem, Tamil Nadu, India</span></footer>
</body></html>`
}

export function pages(){
  const files=new Map<string,string>()
  for(const kind of [0,1]){
    files.set(paths[kind],render(kind))
    for(const e of kind?projects:services) files.set(pathOf(e),render(kind,e))
  }
  if(files.size!==catalog.length+2) throw new Error('Duplicate page slug')
  return files
}
export function sitemap(routes:string[]){
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    ['/',...routes].map(p=>'  <url><loc>'+site+p+'</loc></url>').join('\n')+'\n</urlset>\n'
}
