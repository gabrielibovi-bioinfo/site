// ---------- Search index (shared across all pages) ----------
const SEARCH_INDEX = [
  { title: "Metagenômica 16S", tag: "16S", url: "metagenomica-16s.html", keywords: "metagenômica 16s rrna shotgun illumina nanopore microbioma solo agua fezes taxonomia diversidade qiime dada2 kraken metaphlan" },
  { title: "Metagenômica viral", tag: "Viroma", url: "metagenomica-viral.html", keywords: "viroma virus viral one health epidemiologia spades virsorter contigs filogenia" },
  { title: "Proteômica", tag: "Proteômica", url: "proteomica.html", keywords: "proteomica espectrometria de massas maxquant perseus spectronaut dia tmt proteinas" },
  { title: "Transcriptômica", tag: "RNA-seq", url: "transcriptomica.html", keywords: "transcriptomica rna-seq rnaseq expressao genica deseq2 edger seurat scanpy single cell scrna umap" },
  { title: "Variant calling", tag: "Variant calling", url: "variant-calling.html", keywords: "variant calling genomica clinica gatk wgs wes snp indel cnv variantes vep annovar manhattan" },
  { title: "Consultoria em pesquisa", tag: "Consultoria", url: "index.html#consultoria", keywords: "consultoria estatistica estatística desenho experimental diagnostico diagnóstico metodologia projeto pesquisa" },
  { title: "Divulgação científica", tag: "Artigos", url: "divulgacao-cientifica.html", keywords: "divulgacao cientifica 16s rrna metagenomica transcriptomica rnaseq" },
  { title: "Artigo: RNA-seq", tag: "Artigo", url: "artigos/artigo-rnaseq-controle-qualidade-expressao-diferencial.html", keywords: "transcriptomica rnaseq qualidade expressão diferencial" },
  { title: "Artigo: Metagenômica 16S", tag: "Artigo", url: "artigos/artigo-metagenomica-16s.html", keywords: "16s rrna microbioma amplicon taxonomia diversidade" },
  { title: "Artigo: Transcriptômica RNA-seq", tag: "Artigo", url: "artigos/artigo-transcriptomica-rnaseq.html", keywords: "transcriptomica rnaseq expressão diferencial" },
  { title: "Artigo: Proteômica quantitativa", tag: "Artigo", url: "artigos/artigo-proteomica-quantitativa.html", keywords: "proteomica quantitativa lfq tmt dia normalizacao valores ausentes imputacao limma msstats" },
  { title: "Artigo: Log2FC e significância estatística", tag: "Artigo", url: "artigos/artigo-log2fc-significancia-proteomica.html", keywords: "proteomica log2fc fold change valor p fdr significancia estatistica volcano plot tamanho efeito" },
  { title: "Artigo: Diversidade beta", tag: "Metagenômica", url: "artigos/artigo-diversidade-beta.html", keywords: "diversidade beta microbioma bray curtis unifrac pcoa permanova" },\n  { title: "Artigo: Proteômica", tag: "Proteômica", url: "artigos/artigo-proteomica.html", keywords: "proteomica espectrometria de massas proteinas" },\n  { title: "Artigo: Histograma", tag: "Estatística", url: "artigos/artigo-histograma.html", keywords: "estatística histograma distribuição frequência bins intervalos classes largura sturges scott freedman diaconis" },
  { title: "Artigo: Gráfico Histograma", tag: "Gráficos", url: "artigos/artigo-grafico-histograma.html", keywords: "gráficos histograma R ggplot2 geom_histogram binwidth publicação científica figura" },
  { title: "Política de Privacidade", tag: "Privacidade", url: "politica-de-privacidade.html", keywords: "privacidade lgpd cookies dados" },
  { title: "Home", tag: "Página inicial", url: "index.html", keywords: "home inicio servicos contato" },
  { title: "Sobre", tag: "Quem somos", url: "index.html#sobre", keywords: "sobre empresa equipe quem somos contato" },
  { title: "Serviços", tag: "Análises disponíveis", url: "index.html#servicos", keywords: "ver analises disponiveis" },
  { title: "Contato", tag: "Solicitar orçamento", url: "index.html#contato", keywords: "contato solicitar orcamento orçamento preco preço valor" },
];

function initSearch(){
  const input = document.getElementById('site-search');
  const results = document.getElementById('search-results');
  if(!input || !results) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if(q.length < 2){ results.classList.remove('active'); results.innerHTML=''; return; }
    const normalized = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const matches = SEARCH_INDEX.filter(item =>
      item.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(normalized) || item.keywords.normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(normalized)
    ).slice(0,6);

    if(matches.length === 0){
      results.innerHTML = '<div class="search-empty">Nenhum resultado</div>';
    } else {
      results.innerHTML = matches.map(m =>
        `<a href="${window.location.pathname.includes("/artigos/") ? (m.url.startsWith("artigos/") ? m.url.replace(/^artigos\//, "") : "../" + m.url) : m.url}"><div>${m.title}</div><div class="sr-tag">${m.tag}</div></a>`
      ).join('');
    }
    results.classList.add('active');
  });

  document.addEventListener('click', (e) => {
    if(!e.target.closest('.nav-search')) results.classList.remove('active');
  });
}

// ---------- Terminal typing animation (home hero) ----------
function initTerminal(){
  const body = document.getElementById('terminal-body');
  if(!body) return;

  const lines = [
    { html: `<span class="prompt">$</span> <span class="cmd">analyze --input amostra_solo.fastq --pipeline 16s</span>` },
    { html: `<span class="tag-out" style="background:var(--green-dim);color:var(--green);">QC</span> 2.1M reads · Q30 96.4%` },
    { html: `<span class="tag-out" style="background:var(--purple-dim);color:var(--purple);">TAXONOMIA</span> 340 ASVs classificados (SILVA)` },
    { html: `<span class="tag-out" style="background:var(--coral-dim);color:var(--coral);">DIVERSIDADE</span> Shannon: 4.82 · Chao1: 512` },
    { html: `<span class="prompt">✓</span> relatório gerado em <span class="cmd">report_16s.pdf</span>` },
  ];

  let i = 0;
  function next(){
    if(i >= lines.length) return;
    const div = document.createElement('div');
    div.className = 'terminal-line';
    div.innerHTML = lines[i].html;
    body.appendChild(div);
    i++;
    setTimeout(next, 650);
  }
  setTimeout(next, 400);
}

// ---------- Image carousel ----------
function initCarousels(){
  document.querySelectorAll('.carousel').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const counter = carousel.querySelector('.carousel-counter');
    const caption = carousel.querySelector('.carousel-caption');
    const dotsWrap = carousel.querySelector('.carousel-dots');
    let index = 0;

    const captions = Array.from(slides).map(s => s.dataset.caption || '');

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => go(i));
      dotsWrap.appendChild(dot);
    });
    const dots = carousel.querySelectorAll('.carousel-dot');

    function go(i){
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      counter.textContent = `${index + 1} / ${slides.length}`;
      caption.textContent = captions[index];
      dots.forEach((d, di) => d.classList.toggle('active', di === index));
    }

    carousel.querySelector('.carousel-prev').addEventListener('click', () => go(index - 1));
    carousel.querySelector('.carousel-next').addEventListener('click', () => go(index + 1));
    go(0);
  });
}

// ── Mobile nav toggle ──────────────────────────────────────────────────────
function initNavToggle() {
  const btn   = document.getElementById('nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initTerminal();
  initCarousels();
  initNavToggle();   // ← add this line
});

// Índice lateral padrão para todos os artigos da revista científica
document.addEventListener('DOMContentLoaded',()=>{
 const article=document.querySelector('.article-content'); const toc=document.querySelector('#article-toc nav');
 if(!article||!toc)return;
 const headings=[...article.querySelectorAll('h2[id],h3')].filter(h=>!h.closest('.article-cta'));
 headings.forEach((h,i)=>{if(!h.id){h.id='secao-'+(i+1)+'-'+h.textContent.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
 const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim();if(h.tagName==='H3')a.classList.add('toc-h3');toc.appendChild(a);});
 const links=[...toc.querySelectorAll('a')];
 const setActive=id=>{links.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});};
 if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(visible[0])setActive(visible[0].target.id);},{rootMargin:'-18% 0px -70% 0px',threshold:0});headings.forEach(h=>obs.observe(h));}
 links.forEach(a=>a.addEventListener('click',()=>setActive(a.hash.slice(1))));
});
