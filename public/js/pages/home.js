\
import { api } from '../core/api.js';\
import { getUser } from '../core/session.js';\
import { el } from '../core/dom.js';\
import { toggleTheme, currentTheme } from '../core/theme.js';\
\
// ==========================================\
// USUÁRIO E TEMA\
// ==========================================\
\
const user = await getUser();\
\
const themeBtn = el('button', {\
&#x20; class: 'icon-btn',\
&#x20; type: 'button',\
&#x20; title: 'Alternar tema',\
&#x20; 'aria-label': 'Alternar tema',\
&#x20; onClick: () => {\
&#x20;   toggleTheme();\
&#x20;   updateThemeIcon();\
&#x20; }\
});\
\
function updateThemeIcon() {\
&#x20; themeBtn.textContent = currentTheme() === 'dark' ? '☀️' : '🌙';\
}\
\
updateThemeIcon();\
\
// ==========================================\
// ESTATÍSTICAS\
// ==========================================\
\
let statsData = {\
&#x20; materias: 0,\
&#x20; aulas: 0,\
&#x20; atividades: 0\
};\
\
try {\
&#x20; const response = await api('/stats');\
\
&#x20; if (response) {\
&#x20;   statsData = {\
&#x20;     materias: response.materias ?? response.totalMaterias ?? 0,\
&#x20;     aulas: response.aulas ?? response.totalAulas ?? 0,\
&#x20;     atividades: response.atividades ?? response.totalAtividades ?? 0\
&#x20;   };\
&#x20; }\
} catch (error) {\
&#x20; console.error('Erro ao carregar estatísticas:', error);\
}\
\
const stats = el('section', {\
&#x20; class: 'stats stats-row'\
},\
&#x20; el('article', { class: 'stat-card stat' },\
&#x20;   el('div', { class: 'k', text: 'Matérias' }),\
&#x20;   el('div', { class: 'v', text: String(statsData.materias) })\
&#x20; ),\
\
&#x20; el('article', { class: 'stat-card stat' },\
&#x20;   el('div', { class: 'k', text: 'Aulas' }),\
&#x20;   el('div', { class: 'v', text: String(statsData.aulas) })\
&#x20; ),\
\
&#x20; el('article', { class: 'stat-card stat' },\
&#x20;   el('div', { class: 'k', text: 'Atividades' }),\
&#x20;   el('div', { class: 'v', text: String(statsData.atividades) })\
&#x20; )\
);\
\
// ==========================================\
// NAVEGAÇÃO\
// ==========================================\
\
const navigation = el('nav', {\
&#x20; class: 'nv'\
},\
&#x20; el('a', {\
&#x20;   class: 'lg',\
&#x20;   href: '/dashboard',\
&#x20;   text: 'Vitória Caroline'\
&#x20; }),\
\
&#x20; el('a', {\
&#x20;   href: '/materias',\
&#x20;   text: 'Matérias'\
&#x20; }),\
\
&#x20; el('a', {\
&#x20;   href: '/sobre-mim',\
&#x20;   text: 'Sobre mim'\
&#x20; }),\
\
&#x20; el('a', {\
&#x20;   href: '/dashboard',\
&#x20;   text: 'Início'\
&#x20; }),\
\
&#x20; themeBtn,\
\
&#x20; user\
&#x20;   ? el('a', {\
&#x20;       class: 'btn btn-primary',\
&#x20;       href: '/painel',\
&#x20;       text: 'Meu painel'\
&#x20;     })\
&#x20;   : el('a', {\
&#x20;       class: 'btn btn-primary',\
&#x20;       href: '/login',\
&#x20;       text: 'Entrar'\
&#x20;     })\
);\
\
// ==========================================\
// FOTO DE PERFIL\
// ==========================================\
\
const profileImage = el('img', {\
&#x20; src: '/assets/foto-perfil.jpeg',\
&#x20; alt: 'Foto de perfil',\
&#x20; onError: (event) => {\
&#x20;   event.currentTarget.style.display = 'none';\
&#x20; }\
});\
\
// ==========================================\
// APRESENTAÇÃO\
// ==========================================\
\
const hero = el('section', {\
&#x20; class: 'hr landing-hero'\
},\
&#x20; el('div', {},\
&#x20;   el('span', {\
&#x20;     class: 'kicker',\
&#x20;     text: 'ESTUDANTE DE DSM · FATEC'\
&#x20;   }),\
\
&#x20;   el('h1', {},\
&#x20;     'Transformando ideias em ',\
&#x20;     el('em', { text: 'experiências digitais' })\
&#x20;   ),\
\
&#x20;   el('p', {\
&#x20;     class: 'lead',\
&#x20;     text: 'Sou estudante de Desenvolvimento de Software Multiplataforma, apaixonada por tecnologia, criatividade e desenvolvimento de soluções digitais. Estou sempre aprendendo e explorando novas possibilidades no mundo da programação.'\
&#x20;   }),\
\
&#x20;   el('div', {\
&#x20;     class: 'actions'\
&#x20;   },\
&#x20;     el('a', {\
&#x20;       class: 'btn btn-primary',\
&#x20;       href: '/materias',\
&#x20;       text: 'Conheça meus estudos'\
&#x20;     }),\
\
&#x20;     el('a', {\
&#x20;       class: 'btn btn-outline',\
&#x20;       href: '/sobre-mim',\
&#x20;       text: 'Sobre mim'\
&#x20;     })\
&#x20;   )\
&#x20; ),\
\
&#x20; el('div', {\
&#x20;   class: 'arch'\
&#x20; }, profileImage)\
);\
\
// ==========================================\
// RODAPÉ\
// ==========================================\
\
const footer = el('footer', {\
&#x20; class: 'contact'\
},\
&#x20; el('a', {\
&#x20;   href: 'mailto:seuemail@email.com',\
&#x20;   text: 'E-mail'\
&#x20; }),\
\
&#x20; el('a', {\
&#x20;   href: 'https\://www\.linkedin.com/in/vitoria-caroline-20532b269/',\
&#x20;   target: '\_blank',\
&#x20;   rel: 'noopener noreferrer',\
&#x20;   text: 'LinkedIn'\
&#x20; }),\
\
&#x20; el('a', {\
&#x20;   href: 'https\://www\.instagram.com/vicodegirl',\
&#x20;   target: '\_blank',\
&#x20;   rel: 'noopener noreferrer',\
&#x20;   text: 'Instagram'\
&#x20; })\
);\
\
// ==========================================\
// RENDERIZAÇÃO\
// ==========================================\
\
const root = document.getElementById('root');\
\
root.replaceChildren(\
&#x20; navigation,\
&#x20; el('main', {\
&#x20;   class: 'landing-main'\
&#x20; },\
&#x20;   hero,\
&#x20;   stats\
&#x20; ),\
&#x20; footer\
);\
/\* Landing page: sessões independentes, com bastante respiro entre elas. \*/\
.landing-page {\
&#x20; width: 100%;\
&#x20; overflow: hidden;\
\
&#x20; \--surface-hero: linear-gradient(120deg, #fff0f4 0%, #fce2ec 52%, #f6d9e8 100%);\
&#x20; \--surface-about: linear-gradient(110deg, #fffaf7, #fbeaf0);\
&#x20; \--surface-formation: linear-gradient(135deg, #f8e5ee, #f3eafa);\
&#x20; \--surface-skills: linear-gradient(135deg, #fff0e8, #f9e3ec);\
&#x20; \--surface-goals: linear-gradient(110deg, #f4dce8, #f9e8ef 55%, #f5dce9);\
&#x20; \--surface-experience: linear-gradient(120deg, #fff8f3, #f6e4ee);\
&#x20; \--surface-footer: #f8e5ed;\
&#x20; \--card-tint: rgba(255,255,255,.72);\
}\
\
html[data-theme='dark'] .landing-page {\
&#x20; \--surface-hero: linear-gradient(120deg, #160d18 0%, #241025 52%, #35132b 100%);\
&#x20; \--surface-about: linear-gradient(110deg, #211321, #30172b);\
&#x20; \--surface-formation: linear-gradient(135deg, #25152b, #32172d);\
&#x20; \--surface-skills: linear-gradient(135deg, #211522, #35172b);\
&#x20; \--surface-goals: linear-gradient(110deg, #301426, #211322 58%, #39162f);\
&#x20; \--surface-experience: linear-gradient(120deg, #19101d, #2d172b);\
&#x20; \--surface-footer: #170e19;\
&#x20; \--card-tint: rgba(255,255,255,.045);\
}\
\
.landing-main {\
&#x20; width: 100%;\
}\
\
.nv {\
&#x20; display: flex;\
&#x20; align-items: center;\
&#x20; gap: clamp(10px, 1.8vw, 24px);\
&#x20; padding: 18px clamp(20px, 4vw, 64px);\
&#x20; flex-wrap: wrap;\
&#x20; max-width: 1500px;\
&#x20; margin: 0 auto;\
}\
\
.nv .lg {\
&#x20; font: 700 32px var(--font-script);\
&#x20; color: var(--accent);\
&#x20; margin-right: auto;\
&#x20; white-space: nowrap;\
}\
\
.nv a:not(.btn) {\
&#x20; color: var(--muted);\
&#x20; text-decoration: none;\
&#x20; font-size: 13px;\
&#x20; font-weight: 700;\
}\
\
.nv a:not(.btn):hover {\
&#x20; color: var(--accent);\
}\
\
.nv .icon-btn {\
&#x20; flex: none;\
}\
\
/\* Abertura \*/\
.hr.landing-hero {\
&#x20; display: grid;\
&#x20; grid-template-columns: minmax(0, 1.15fr) minmax(240px, .85fr);\
&#x20; align-items: center;\
&#x20; gap: clamp(28px, 6vw, 88px);\
&#x20; padding: clamp(44px, 7vw, 96px) clamp(24px, 8vw, 120px);\
&#x20; width: min(1500px, calc(100% - 36px));\
&#x20; margin: 16px auto 0;\
&#x20; background: var(--surface-hero);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 34px 110px 34px 110px;\
&#x20; box-shadow: var(--shadow);\
&#x20; overflow: hidden;\
&#x20; position: relative;\
}\
\
.landing-hero > div:first-child {\
&#x20; max-width: 690px;\
&#x20; position: relative;\
&#x20; z-index: 1;\
}\
\
.landing-hero h1 {\
&#x20; font-size: clamp(38px, 5vw, 68px);\
&#x20; line-height: 1.04;\
&#x20; margin: 20px 0 18px;\
&#x20; max-width: 760px;\
}\
\
.landing-hero h1 em {\
&#x20; font: 700 1.16em var(--font-script);\
&#x20; color: var(--accent);\
&#x20; font-style: normal;\
}\
\
.lead {\
&#x20; font-size: clamp(15px, 1.3vw, 18px);\
&#x20; max-width: 590px;\
&#x20; color: var(--muted);\
}\
\
.actions {\
&#x20; display: flex;\
&#x20; gap: 14px;\
&#x20; flex-wrap: wrap;\
&#x20; margin-top: 26px;\
}\
\
.kicker {\
&#x20; display: inline-block;\
&#x20; background: var(--card-solid);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 999px;\
&#x20; padding: 7px 14px;\
&#x20; font-weight: 800;\
&#x20; font-size: 10px;\
&#x20; letter-spacing: .12em;\
&#x20; text-transform: uppercase;\
&#x20; color: var(--accent);\
&#x20; box-shadow: var(--shadow);\
}\
\
.arch {\
&#x20; justify-self: center;\
&#x20; width: min(340px, 100%);\
&#x20; aspect-ratio: 4 / 5;\
&#x20; border-radius: 180px 180px 28px 28px;\
&#x20; background: var(--card-solid);\
&#x20; border: 7px solid var(--border);\
&#x20; box-shadow: 0 18px 48px rgba(217,54,120,.18);\
&#x20; display: grid;\
&#x20; place-items: center;\
&#x20; overflow: hidden;\
&#x20; position: relative;\
&#x20; z-index: 1;\
}\
\
.arch img {\
&#x20; width: 100%;\
&#x20; height: 100%;\
&#x20; object-fit: cover;\
}\
\
/\* Indicadores em uma faixa separada da apresentação \*/\
.stats.stats-row {\
&#x20; display: grid;\
&#x20; grid-template-columns: repeat(3, minmax(0, 1fr));\
&#x20; gap: 16px;\
&#x20; width: min(900px, calc(100% - 48px));\
&#x20; margin: 28px auto 64px;\
&#x20; padding: 0;\
&#x20; position: relative;\
&#x20; z-index: 2;\
}\
\
.stat-card {\
&#x20; padding: 20px 24px;\
&#x20; background: var(--card-solid);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 18px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.stat .k {\
&#x20; font-size: 11px;\
&#x20; letter-spacing: .08em;\
&#x20; text-transform: uppercase;\
&#x20; color: var(--muted);\
}\
\
.stat .v {\
&#x20; font-size: 30px;\
&#x20; line-height: 1.1;\
&#x20; color: var(--accent);\
}\
\
/\* Cada sessão vira uma faixa independente. \*/\
.about-panel,\
\#formacao,\
.experience-grid,\
\#habilidades,\
.goals-panel {\
&#x20; width: min(1500px, calc(100% - 36px));\
&#x20; max-width: 1500px;\
&#x20; margin: 0 auto 58px;\
&#x20; position: relative;\
}\
\
.about-panel {\
&#x20; padding: clamp(30px, 5vw, 64px);\
&#x20; background: var(--surface-about);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 110px 28px 110px 28px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.about-panel h2,\
.section-heading h2,\
.goals-panel h2 {\
&#x20; font-size: clamp(27px, 3vw, 38px);\
&#x20; margin: 8px 0 12px;\
}\
\
.about-panel p {\
&#x20; max-width: 1050px;\
&#x20; line-height: 1.85;\
&#x20; margin: 10px 0;\
}\
\
\#formacao {\
&#x20; padding: clamp(30px, 5vw, 58px);\
&#x20; background: var(--surface-formation);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 28px 110px 28px 110px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.section-heading {\
&#x20; padding: 0 4px 22px;\
}\
\
.section-heading p {\
&#x20; color: var(--muted);\
&#x20; margin: 7px 0 0;\
}\
\
.formation-grid {\
&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));\
&#x20; margin-top: 0;\
&#x20; gap: 18px;\
}\
\
.info-card {\
&#x20; border-radius: 20px;\
&#x20; padding: 26px;\
&#x20; background: var(--card-tint);\
&#x20; border: 1px solid var(--border);\
&#x20; min-height: 145px;\
&#x20; box-shadow: 0 8px 24px rgba(40,10,30,.05);\
}\
\
.info-card h3 {\
&#x20; font-size: 18px;\
&#x20; margin: 8px 0;\
}\
\
.info-card p {\
&#x20; line-height: 1.7;\
}\
\
.experience-grid {\
&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));\
&#x20; padding: clamp(28px, 4vw, 48px);\
&#x20; margin-bottom: 58px;\
&#x20; gap: 18px;\
&#x20; background: var(--surface-experience);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 110px 28px 110px 28px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.experience-grid .info-card {\
&#x20; background: var(--card-tint);\
}\
\
\#habilidades {\
&#x20; padding: clamp(30px, 5vw, 58px);\
&#x20; margin-bottom: 58px;\
&#x20; background: var(--surface-skills);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 28px 110px 28px 110px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.skills-grid {\
&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));\
&#x20; margin-top: 0;\
&#x20; gap: 18px;\
}\
\
.skill-card {\
&#x20; background: var(--card-tint);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 20px;\
&#x20; padding: 26px;\
&#x20; box-shadow: 0 8px 24px rgba(40,10,30,.05);\
}\
\
.skill-card h3 {\
&#x20; font-size: 18px;\
&#x20; margin-bottom: 8px;\
}\
\
.skill-card .actions {\
&#x20; margin-top: 16px;\
&#x20; gap: 9px;\
}\
\
.chip {\
&#x20; padding: 6px 14px;\
&#x20; border: 1px solid var(--border);\
}\
\
.goals-panel {\
&#x20; padding: clamp(30px, 5vw, 58px);\
&#x20; margin-bottom: 58px;\
&#x20; background: var(--surface-goals);\
&#x20; border: 1px solid var(--border);\
&#x20; border-radius: 110px 28px 110px 28px;\
&#x20; box-shadow: var(--shadow);\
}\
\
.goals-panel p {\
&#x20; max-width: 1100px;\
&#x20; line-height: 1.85;\
}\
\
.contact {\
&#x20; display: flex;\
&#x20; gap: 28px;\
&#x20; justify-content: center;\
&#x20; flex-wrap: wrap;\
&#x20; padding: 34px 24px 52px;\
&#x20; font-weight: 700;\
&#x20; border-top: 1px solid var(--border);\
&#x20; background: var(--surface-footer);\
}\
\
.contact a {\
&#x20; text-decoration: none;\
}\
\
@media (max-width: 850px) {\
&#x20; .nv {\
&#x20;   padding: 16px 20px;\
&#x20;   gap: 12px;\
&#x20; }\
\
&#x20; .nv .lg {\
&#x20;   width: 100%;\
&#x20; }\
\
&#x20; .hr.landing-hero {\
&#x20;   grid-template-columns: 1fr;\
&#x20;   text-align: center;\
&#x20;   margin: 8px auto 0;\
&#x20;   padding: 38px 24px;\
&#x20;   border-radius: 28px 70px 28px 70px;\
&#x20; }\
\
&#x20; .landing-hero > div:first-child {\
&#x20;   margin: 0 auto;\
&#x20; }\
\
&#x20; .landing-hero .lead {\
&#x20;   margin-left: auto;\
&#x20;   margin-right: auto;\
&#x20; }\
\
&#x20; .landing-hero .actions {\
&#x20;   justify-content: center;\
&#x20; }\
\
&#x20; .arch {\
&#x20;   width: min(270px, 78vw);\
&#x20; }\
\
&#x20; .stats.stats-row {\
&#x20;   margin-top: 24px;\
&#x20;   margin-bottom: 48px;\
&#x20; }\
\
&#x20; .about-panel,\
&#x20; \#formacao,\
&#x20; .experience-grid,\
&#x20; \#habilidades,\
&#x20; .goals-panel {\
&#x20;   width: calc(100% - 28px);\
&#x20;   margin-bottom: 38px;\
&#x20; }\
\
&#x20; .about-panel,\
&#x20; \#formacao,\
&#x20; \#habilidades,\
&#x20; .goals-panel,\
&#x20; .experience-grid {\
&#x20;   border-radius: 26px 70px 26px 70px;\
&#x20; }\
}\
\
@media (max-width: 560px) {\
&#x20; .stats.stats-row {\
&#x20;   grid-template-columns: 1fr;\
&#x20;   max-width: 420px;\
&#x20; }\
\
&#x20; .formation-grid,\
&#x20; .experience-grid,\
&#x20; .skills-grid {\
&#x20;   grid-template-columns: 1fr;\
&#x20; }\
\
&#x20; .nv a:not(.btn) {\
&#x20;   font-size: 12px;\
&#x20; }\
\
&#x20; .landing-hero h1 {\
&#x20;   font-size: clamp(34px, 10vw, 48px);\
&#x20; }\
\
&#x20; .contact {\
&#x20;   gap: 16px;\
&#x20; }\
\
&#x20; .stat-card {\
&#x20;   padding: 16px 20px;\
&#x20; }\
}\
**/\* Landing page: sessões independentes, com bastante respiro entre elas. \*/**\
**.landing-page {**\
**&#x20; width: 100%;**\
**&#x20; overflow: hidden;**\
\
**&#x20; --surface-hero: linear-gradient(120deg, #fff0f4 0%, #fce2ec 52%, #f6d9e8 100%);**\
**&#x20; --surface-about: linear-gradient(110deg, #fffaf7, #fbeaf0);**\
**&#x20; --surface-formation: linear-gradient(135deg, #f8e5ee, #f3eafa);**\
**&#x20; --surface-skills: linear-gradient(135deg, #fff0e8, #f9e3ec);**\
**&#x20; --surface-goals: linear-gradient(110deg, #f4dce8, #f9e8ef 55%, #f5dce9);**\
**&#x20; --surface-experience: linear-gradient(120deg, #fff8f3, #f6e4ee);**\
**&#x20; --surface-footer: #f8e5ed;**\
**&#x20; --card-tint: rgba(255,255,255,.72);**\
**}**\
\
**html[data-theme='dark'] .landing-page {**\
**&#x20; --surface-hero: linear-gradient(120deg, #160d18 0%, #241025 52%, #35132b 100%);**\
**&#x20; --surface-about: linear-gradient(110deg, #211321, #30172b);**\
**&#x20; --surface-formation: linear-gradient(135deg, #25152b, #32172d);**\
**&#x20; --surface-skills: linear-gradient(135deg, #211522, #35172b);**\
**&#x20; --surface-goals: linear-gradient(110deg, #301426, #211322 58%, #39162f);**\
**&#x20; --surface-experience: linear-gradient(120deg, #19101d, #2d172b);**\
**&#x20; --surface-footer: #170e19;**\
**&#x20; --card-tint: rgba(255,255,255,.045);**\
**}**\
\
**.landing-main {**\
**&#x20; width: 100%;**\
**}**\
\
**.nv {**\
**&#x20; display: flex;**\
**&#x20; align-items: center;**\
**&#x20; gap: clamp(10px, 1.8vw, 24px);**\
**&#x20; padding: 18px clamp(20px, 4vw, 64px);**\
**&#x20; flex-wrap: wrap;**\
**&#x20; max-width: 1500px;**\
**&#x20; margin: 0 auto;**\
**}**\
\
**.nv .lg {**\
**&#x20; font: 700 32px var(--font-script);**\
**&#x20; color: var(--accent);**\
**&#x20; margin-right: auto;**\
**&#x20; white-space: nowrap;**\
**}**\
\
**.nv a:not(.btn) {**\
**&#x20; color: var(--muted);**\
**&#x20; text-decoration: none;**\
**&#x20; font-size: 13px;**\
**&#x20; font-weight: 700;**\
**}**\
\
**.nv a:not(.btn):hover {**\
**&#x20; color: var(--accent);**\
**}**\
\
**.nv .icon-btn {**\
**&#x20; flex: none;**\
**}**\
\
**/\* Abertura \*/**\
**.hr.landing-hero {**\
**&#x20; display: grid;**\
**&#x20; grid-template-columns: minmax(0, 1.15fr) minmax(240px, .85fr);**\
**&#x20; align-items: center;**\
**&#x20; gap: clamp(28px, 6vw, 88px);**\
**&#x20; padding: clamp(44px, 7vw, 96px) clamp(24px, 8vw, 120px);**\
**&#x20; width: min(1500px, calc(100% - 36px));**\
**&#x20; margin: 16px auto 0;**\
**&#x20; background: var(--surface-hero);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 34px 110px 34px 110px;**\
**&#x20; box-shadow: var(--shadow);**\
**&#x20; overflow: hidden;**\
**&#x20; position: relative;**\
**}**\
\
**.landing-hero > div:first-child {**\
**&#x20; max-width: 690px;**\
**&#x20; position: relative;**\
**&#x20; z-index: 1;**\
**}**\
\
**.landing-hero h1 {**\
**&#x20; font-size: clamp(38px, 5vw, 68px);**\
**&#x20; line-height: 1.04;**\
**&#x20; margin: 20px 0 18px;**\
**&#x20; max-width: 760px;**\
**}**\
\
**.landing-hero h1 em {**\
**&#x20; font: 700 1.16em var(--font-script);**\
**&#x20; color: var(--accent);**\
**&#x20; font-style: normal;**\
**}**\
\
**.lead {**\
**&#x20; font-size: clamp(15px, 1.3vw, 18px);**\
**&#x20; max-width: 590px;**\
**&#x20; color: var(--muted);**\
**}**\
\
**.actions {**\
**&#x20; display: flex;**\
**&#x20; gap: 14px;**\
**&#x20; flex-wrap: wrap;**\
**&#x20; margin-top: 26px;**\
**}**\
\
**.kicker {**\
**&#x20; display: inline-block;**\
**&#x20; background: var(--card-solid);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 999px;**\
**&#x20; padding: 7px 14px;**\
**&#x20; font-weight: 800;**\
**&#x20; font-size: 10px;**\
**&#x20; letter-spacing: .12em;**\
**&#x20; text-transform: uppercase;**\
**&#x20; color: var(--accent);**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.arch {**\
**&#x20; justify-self: center;**\
**&#x20; width: min(340px, 100%);**\
**&#x20; aspect-ratio: 4 / 5;**\
**&#x20; border-radius: 180px 180px 28px 28px;**\
**&#x20; background: var(--card-solid);**\
**&#x20; border: 7px solid var(--border);**\
**&#x20; box-shadow: 0 18px 48px rgba(217,54,120,.18);**\
**&#x20; display: grid;**\
**&#x20; place-items: center;**\
**&#x20; overflow: hidden;**\
**&#x20; position: relative;**\
**&#x20; z-index: 1;**\
**}**\
\
**.arch img {**\
**&#x20; width: 100%;**\
**&#x20; height: 100%;**\
**&#x20; object-fit: cover;**\
**}**\
\
**/\* Indicadores em uma faixa separada da apresentação \*/**\
**.stats.stats-row {**\
**&#x20; display: grid;**\
**&#x20; grid-template-columns: repeat(3, minmax(0, 1fr));**\
**&#x20; gap: 16px;**\
**&#x20; width: min(900px, calc(100% - 48px));**\
**&#x20; margin: 28px auto 64px;**\
**&#x20; padding: 0;**\
**&#x20; position: relative;**\
**&#x20; z-index: 2;**\
**}**\
\
**.stat-card {**\
**&#x20; padding: 20px 24px;**\
**&#x20; background: var(--card-solid);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 18px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.stat .k {**\
**&#x20; font-size: 11px;**\
**&#x20; letter-spacing: .08em;**\
**&#x20; text-transform: uppercase;**\
**&#x20; color: var(--muted);**\
**}**\
\
**.stat .v {**\
**&#x20; font-size: 30px;**\
**&#x20; line-height: 1.1;**\
**&#x20; color: var(--accent);**\
**}**\
\
**/\* Cada sessão vira uma faixa independente. \*/**\
**.about-panel,**\
**#formacao,**\
**.experience-grid,**\
**#habilidades,**\
**.goals-panel {**\
**&#x20; width: min(1500px, calc(100% - 36px));**\
**&#x20; max-width: 1500px;**\
**&#x20; margin: 0 auto 58px;**\
**&#x20; position: relative;**\
**}**\
\
**.about-panel {**\
**&#x20; padding: clamp(30px, 5vw, 64px);**\
**&#x20; background: var(--surface-about);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 110px 28px 110px 28px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.about-panel h2,**\
**.section-heading h2,**\
**.goals-panel h2 {**\
**&#x20; font-size: clamp(27px, 3vw, 38px);**\
**&#x20; margin: 8px 0 12px;**\
**}**\
\
**.about-panel p {**\
**&#x20; max-width: 1050px;**\
**&#x20; line-height: 1.85;**\
**&#x20; margin: 10px 0;**\
**}**\
\
**#formacao {**\
**&#x20; padding: clamp(30px, 5vw, 58px);**\
**&#x20; background: var(--surface-formation);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 28px 110px 28px 110px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.section-heading {**\
**&#x20; padding: 0 4px 22px;**\
**}**\
\
**.section-heading p {**\
**&#x20; color: var(--muted);**\
**&#x20; margin: 7px 0 0;**\
**}**\
\
**.formation-grid {**\
**&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));**\
**&#x20; margin-top: 0;**\
**&#x20; gap: 18px;**\
**}**\
\
**.info-card {**\
**&#x20; border-radius: 20px;**\
**&#x20; padding: 26px;**\
**&#x20; background: var(--card-tint);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; min-height: 145px;**\
**&#x20; box-shadow: 0 8px 24px rgba(40,10,30,.05);**\
**}**\
\
**.info-card h3 {**\
**&#x20; font-size: 18px;**\
**&#x20; margin: 8px 0;**\
**}**\
\
**.info-card p {**\
**&#x20; line-height: 1.7;**\
**}**\
\
**.experience-grid {**\
**&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));**\
**&#x20; padding: clamp(28px, 4vw, 48px);**\
**&#x20; margin-bottom: 58px;**\
**&#x20; gap: 18px;**\
**&#x20; background: var(--surface-experience);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 110px 28px 110px 28px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.experience-grid .info-card {**\
**&#x20; background: var(--card-tint);**\
**}**\
\
**#habilidades {**\
**&#x20; padding: clamp(30px, 5vw, 58px);**\
**&#x20; margin-bottom: 58px;**\
**&#x20; background: var(--surface-skills);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 28px 110px 28px 110px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.skills-grid {**\
**&#x20; grid-template-columns: repeat(2, minmax(0, 1fr));**\
**&#x20; margin-top: 0;**\
**&#x20; gap: 18px;**\
**}**\
\
**.skill-card {**\
**&#x20; background: var(--card-tint);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 20px;**\
**&#x20; padding: 26px;**\
**&#x20; box-shadow: 0 8px 24px rgba(40,10,30,.05);**\
**}**\
\
**.skill-card h3 {**\
**&#x20; font-size: 18px;**\
**&#x20; margin-bottom: 8px;**\
**}**\
\
**.skill-card .actions {**\
**&#x20; margin-top: 16px;**\
**&#x20; gap: 9px;**\
**}**\
\
**.chip {**\
**&#x20; padding: 6px 14px;**\
**&#x20; border: 1px solid var(--border);**\
**}**\
\
**.goals-panel {**\
**&#x20; padding: clamp(30px, 5vw, 58px);**\
**&#x20; margin-bottom: 58px;**\
**&#x20; background: var(--surface-goals);**\
**&#x20; border: 1px solid var(--border);**\
**&#x20; border-radius: 110px 28px 110px 28px;**\
**&#x20; box-shadow: var(--shadow);**\
**}**\
\
**.goals-panel p {**\
**&#x20; max-width: 1100px;**\
**&#x20; line-height: 1.85;**\
**}**\
\
**.contact {**\
**&#x20; display: flex;**\
**&#x20; gap: 28px;**\
**&#x20; justify-content: center;**\
**&#x20; flex-wrap: wrap;**\
**&#x20; padding: 34px 24px 52px;**\
**&#x20; font-weight: 700;**\
**&#x20; border-top: 1px solid var(--border);**\
**&#x20; background: var(--surface-footer);**\
**}**\
\
**.contact a {**\
**&#x20; text-decoration: none;**\
**}**\
\
**@media (max-width: 850px) {**\
**&#x20; .nv {**\
**&#x20;   padding: 16px 20px;**\
**&#x20;   gap: 12px;**\
**&#x20; }**\
\
**&#x20; .nv .lg {**\
**&#x20;   width: 100%;**\
**&#x20; }**\
\
**&#x20; .hr.landing-hero {**\
**&#x20;   grid-template-columns: 1fr;**\
**&#x20;   text-align: center;**\
**&#x20;   margin: 8px auto 0;**\
**&#x20;   padding: 38px 24px;**\
**&#x20;   border-radius: 28px 70px 28px 70px;**\
**&#x20; }**\
\
**&#x20; .landing-hero > div:first-child {**\
**&#x20;   margin: 0 auto;**\
**&#x20; }**\
\
**&#x20; .landing-hero .lead {**\
**&#x20;   margin-left: auto;**\
**&#x20;   margin-right: auto;**\
**&#x20; }**\
\
**&#x20; .landing-hero .actions {**\
**&#x20;   justify-content: center;**\
**&#x20; }**\
\
**&#x20; .arch {**\
**&#x20;   width: min(270px, 78vw);**\
**&#x20; }**\
\
**&#x20; .stats.stats-row {**\
**&#x20;   margin-top: 24px;**\
**&#x20;   margin-bottom: 48px;**\
**&#x20; }**\
\
**&#x20; .about-panel,**\
**&#x20; #formacao,**\
**&#x20; .experience-grid,**\
**&#x20; #habilidades,**\
**&#x20; .goals-panel {**\
**&#x20;   width: calc(100% - 28px);**\
**&#x20;   margin-bottom: 38px;**\
**&#x20; }**\
\
**&#x20; .about-panel,**\
**&#x20; #formacao,**\
**&#x20; #habilidades,**\
**&#x20; .goals-panel,**\
**&#x20; .experience-grid {**\
**&#x20;   border-radius: 26px 70px 26px 70px;**\
**&#x20; }**\
**}**\
\
**@media (max-width: 560px) {**\
**&#x20; .stats.stats-row {**\
**&#x20;   grid-template-columns: 1fr;**\
**&#x20;   max-width: 420px;**\
**&#x20; }**\
\
**&#x20; .formation-grid,**\
**&#x20; .experience-grid,**\
**&#x20; .skills-grid {**\
**&#x20;   grid-template-columns: 1fr;**\
**&#x20; }**\
\
**&#x20; .nv a:not(.btn) {**\
**&#x20;   font-size: 12px;**\
**&#x20; }**\
\
**&#x20; .landing-hero h1 {**\
**&#x20;   font-size: clamp(34px, 10vw, 48px);**\
**&#x20; }**\
\
**&#x20; .contact {**\
**&#x20;   gap: 16px;**\
**&#x20; }**\
\
**&#x20; .stat-card {**\
**&#x20;   padding: 16px 20px;**\
**&#x20; }**\
**}\<!doctype html>**\
**\<html lang="pt-BR">**\
**\<head>**\
**\<meta charset="utf-8">**\
**\<meta name="viewport" content="width=device-width, initial-scale=1">**\
**\<title>Início · Vitória Caroline\</title>**\
**\<meta name="description" content="Portfólio acadêmico e profissional de Vitória Caroline, estudante de Desenvolvimento de Software Multiplataforma na FATEC.">**\
**\<link rel="preconnect" href="https\://fonts.googleapis.com">**\
**\<link rel="preconnect" href="https\://fonts.gstatic.com" crossorigin>**\
**\<link href="https\://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Sans:wght@400;500;700;800&display=swap" rel="stylesheet">**\
**\<script src="/js/theme-init.js">\</script>**\
**\<link rel="stylesheet" href="/css/tokens.css">**\
**\<link rel="stylesheet" href="/css/app.css">**\
**\<link rel="stylesheet" href="/css/landing.css">**\
**\</head>**\
**\<body>**\
**\<div id="root">\<noscript>Ative o JavaScript para usar o portal.\</noscript>\</div>**\
**\<script type="module" src="/js/pages/home.js">\</script>**\
**\</body>**\
**\</html>**\
**\<!DOCTYPE html>**\
**\<html lang="pt-BR">**\
**\<head>**\
**&#x20; \<meta charset="UTF-8">**\
**&#x20; \<meta name="viewport" content="width=device-width, initial-scale=1">**\
\
**&#x20; \<title>Início | Vitória Caroline\</title>**\
\
**&#x20; \<meta**\
**&#x20;   name="description"**\
**&#x20;   content="Portfólio acadêmico de Vitória Caroline, estudante de Desenvolvimento de Software Multiplataforma na FATEC."**\
**&#x20; >**\
\
**&#x20; \<meta name="theme-color" content="#f8e5ed">**\
\
**&#x20; \<script src="/js/theme-init.js">\</script>**\
\
**&#x20; \<link rel="preconnect" href="https\://fonts.googleapis.com">**\
**&#x20; \<link rel="preconnect" href="https\://fonts.gstatic.com" crossorigin>**\
\
**&#x20; \<link**\
**&#x20;   href="https\://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap"**\
**&#x20;   rel="stylesheet"**\
**&#x20; >**\
\
**&#x20; \<link rel="stylesheet" href="/css/tokens.css">**\
**&#x20; \<link rel="stylesheet" href="/css/app.css">**\
**&#x20; \<link rel="stylesheet" href="/css/dashboard.css">**\
**\</head>**\
\
**\<body>**\
**&#x20; \<div id="root" class="landing-page">\</div>**\
\
**&#x20; \<script type="module" src="/js/pages/dashboard.js">\</script>**\
**\</body>**\
**\</html>**
