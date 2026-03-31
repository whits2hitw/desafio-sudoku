(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function e(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(t){if(t.ep)return;t.ep=!0;const r=e(t);fetch(t.href,r)}})();const i=9,u=3;function A(a){for(let o=0;o<i;o+=1){if(y(a[o]))return!0;const e=a.map(s=>s[o]);if(y(e))return!0}for(let o=0;o<i;o+=u)for(let e=0;e<i;e+=u){const s=[];for(let t=o;t<o+u;t+=1)for(let r=e;r<e+u;r+=1)s.push(a[t][r]);if(y(s))return!0}return!1}function d(a){return a.map(o=>[...o])}function T(a){return a.every(o=>o.every(e=>e!==0))}function p(a){const o=new Set;for(let e=0;e<i;e+=1)S(a[e].map((s,t)=>({value:s,row:e,col:t})),o);for(let e=0;e<i;e+=1)S(a.map((s,t)=>({value:s[e],row:t,col:e})),o);for(let e=0;e<i;e+=u)for(let s=0;s<i;s+=u){const t=[];for(let r=e;r<e+u;r+=1)for(let l=s;l<s+u;l+=1)t.push({value:a[r][l],row:r,col:l});S(t,o)}return o}function g(a,o){return`${a}-${o}`}function y(a){const o=a.filter(e=>e!==0);return new Set(o).size!==o.length}function S(a,o){const e=new Map;for(const s of a){if(s.value===0)continue;const t=e.get(s.value)??[];t.push({row:s.row,col:s.col}),e.set(s.value,t)}for(const s of e.values())if(!(s.length<2))for(const t of s)o.add(g(t.row,t.col))}const m=[[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]];function D(a){throw new Error("TODO: implementar solveSudoku")}const N=document.querySelector("#app");if(!N)throw new Error("Elemento #app nao encontrado");let v=d(m),n=d(m),k=j(v),O={tone:"neutral",text:"Preencha o tabuleiro manualmente ou conecte seu solver no botao Resolver com algoritmo."};N.innerHTML=`
  <main class="layout">
    <section class="hero-card">
      <div class="hero-copy">
        <p class="eyebrow">Desafio de logica</p>
        <h1>Sudoku Studio</h1>
        <p class="hero-text">
          Resolva na mao, valide conflitos em tempo real e depois conecte seu proprio algoritmo
          de backtracking no botao final.
        </p>
      </div>
      <div class="hero-panel">
        <p class="hero-panel-label">Missao</p>
        <p class="hero-panel-title">Fazer o jogo funcionar antes de automatizar a solucao</p>
      </div>
    </section>

    <section class="workspace">
      <div class="board-panel">
        <div class="board-header">
          <div>
            <p class="section-label">Tabuleiro</p>
            <h2>Resolucao manual</h2>
          </div>
          <div class="legend">
            <span><i class="legend-swatch legend-fixed"></i>fixa</span>
            <span><i class="legend-swatch legend-editable"></i>editavel</span>
            <span><i class="legend-swatch legend-conflict"></i>conflito</span>
          </div>
        </div>
        <div id="status" class="status"></div>
        <div id="board" class="board" aria-label="Tabuleiro de sudoku"></div>
      </div>

      <aside class="side-panel">
        <div class="actions-card">
          <p class="section-label">Acoes</p>
          <div class="actions-grid">
            <button id="load-example" class="primary-button">Carregar exemplo</button>
            <button id="clear-board" class="secondary-button">Limpar jogaveis</button>
            <button id="validate-board" class="secondary-button">Validar tabuleiro</button>
            <button id="solve-board" class="accent-button">Resolver com algoritmo</button>
          </div>
        </div>

        <div class="guide-card">
          <p class="section-label">O que ja esta pronto</p>
          <ul>
            <li>Grade editavel com celulas fixas travadas</li>
            <li>Destaque de conflitos em linha, coluna e bloco</li>
            <li>Validacao manual por botao</li>
            <li>Puzzle inicial para jogar na tela</li>
          </ul>
        </div>

        <div class="guide-card todo-card">
          <p class="section-label">Ponto do desafio</p>
          <p>
            O botao Resolver chama <strong>solveSudoku</strong>. Hoje ele ainda dispara um TODO.
            O mentorado precisa implementar a regra de jogada e o backtracking em
            <strong>src/solver.ts</strong>.
          </p>
        </div>
      </aside>
    </section>
  </main>
`;const b=document.querySelector("#board"),L=document.querySelector("#status");if(!b||!L)throw new Error("Elementos principais da interface nao encontrados");f();c(O.tone,O.text);const w=document.querySelector("#load-example"),x=document.querySelector("#clear-board"),C=document.querySelector("#validate-board"),E=document.querySelector("#solve-board");w==null||w.addEventListener("click",()=>{v=d(m),n=d(m),k=j(v),f(),c("neutral","Puzzle de exemplo carregado. Agora vale resolver na tela ou testar sua logica.")});x==null||x.addEventListener("click",()=>{n=v.map(a=>a.map(o=>o)),f(),c("neutral","Somente as casas editaveis foram limpas.")});C==null||C.addEventListener("click",()=>{if(p(n).size>0||A(n)){f(),c("error","Existem conflitos no tabuleiro. Revise linha, coluna ou bloco destacados.");return}if(T(n)){c("success","Tabuleiro completo e sem conflitos. Boa indicacao de que a resolucao manual esta correta.");return}c("success","Sem conflitos ate agora. O tabuleiro ainda nao esta completo.")});E==null||E.addEventListener("click",()=>{if(p(n).size>0){c("error","Corrija os conflitos antes de chamar o algoritmo.");return}try{const a=D(d(n));if(!a.solved||!a.board){c("error",a.error??"O algoritmo nao encontrou uma solucao.");return}n=d(a.board),f(),c("success","Tabuleiro resolvido pelo algoritmo implementado no desafio.")}catch(a){c("error",a instanceof Error?a.message:"Erro inesperado ao executar o solver.")}});function f(){const a=p(n);b.innerHTML="";for(let o=0;o<i;o+=1)for(let e=0;e<i;e+=1){const s=n[o][e],t=g(o,e),r=document.createElement("input"),l=k.has(t);r.className=P(o,e,l,a.has(t)),r.type="text",r.inputMode="numeric",r.maxLength=1,r.value=s===0?"":String(s),r.placeholder=l?"":"·",r.ariaLabel=`Linha ${o+1}, coluna ${e+1}`,r.dataset.cell=t,r.dataset.row=String(o),r.dataset.col=String(e),r.disabled=l,l||r.addEventListener("input",R=>{const z=R.currentTarget,h=M(z.value);z.value=h===0?"":String(h),n[o][e]=h;const q=p(n);if(V(q),q.size>0){c("error","Ha conflitos em destaque. Ajuste os numeros antes de seguir.");return}if(T(n)){c("success","Tabuleiro completo. Agora valide ou teste o botao Resolver com sua implementacao.");return}c("neutral","Tabuleiro atualizado. Continue preenchendo as casas vazias.")}),b.appendChild(r)}}function V(a){b.querySelectorAll("input[data-cell]").forEach(e=>{const s=Number(e.dataset.row),t=Number(e.dataset.col),r=g(s,t),l=k.has(r);e.className=P(s,t,l,a.has(r))})}function P(a,o,e,s){const t=["cell"];return(o+1)%3===0&&o!==i-1&&t.push("cell-block-right"),(a+1)%3===0&&a!==i-1&&t.push("cell-block-bottom"),e?t.push("cell-fixed"):t.push("cell-editable"),s&&t.push("cell-conflict"),t.join(" ")}function c(a,o){O={tone:a,text:o},L.className=`status status-${a}`,L.textContent=o}function j(a){const o=new Set;for(let e=0;e<i;e+=1)for(let s=0;s<i;s+=1)a[e][s]!==0&&o.add(g(e,s));return o}function M(a){const o=a.replace(/[^0-9]/g,"");if(o==="")return 0;const e=Number(o[o.length-1]);return e<1||e>9?0:e}
