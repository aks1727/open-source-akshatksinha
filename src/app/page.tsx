import Link from "next/link";
import { ArrowUpRight, GithubIcon } from "@/components/icons";
import ProjectDirectory from "@/components/project-directory";
import { Reveal } from "@/components/reveal";
import { allTechnologies, projects } from "@/data/projects";

const featured = projects.find((project) => project.featured)!;

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{index}</span><i />{children}</div>;
}

function RunnerPreview() {
  return <div className="runner-preview" aria-label="Illustration of a code runner interface">
    <div className="runner-glow" /><div className="runner-grid" />
    <div className="runner-chrome"><span><i /><i /><i /></span><b>vaiaksh / runner</b><em>0.0.3</em></div>
    <div className="runner-workspace">
      <div className="runner-sidebar"><span>EXPLORER</span><b>⌄</b><p>solution.cpp</p><p>input.txt</p><p>output</p></div>
      <div className="runner-code"><div className="code-top"><span>solution.cpp</span><em>×</em></div><pre><code><span className="code-purple">#include</span> <span className="code-green">&lt;bits/stdc++.h&gt;</span>{"\n"}<span className="code-purple">using namespace</span> std;{"\n\n"}<span className="code-blue">int</span> main() {"{"}{"\n"}  ios::sync_with_stdio(<span className="code-orange">false</span>);{"\n"}  cin.tie(<span className="code-orange">nullptr</span>);{"\n\n"}  <span className="code-blue">int</span> n; cin &gt;&gt; n;{"\n"}  cout &lt;&lt; solve(n);{"\n"}{"}"}</code></pre></div>
      <div className="runner-panel"><div className="panel-tabs"><span>INPUT</span><span className="is-active">OUTPUT</span></div><p className="panel-label">Run complete <i /></p><strong>42</strong><div className="metrics"><span>time <b>2ms</b></span><span>memory <b>4.6MB</b></span><span>exit <b>0</b></span></div></div>
    </div>
    <div className="runner-command"><span>$</span> execute solution.cpp <b>● ready</b></div>
  </div>;
}

export default function Home() {
  return <main>
    <section className="hero shell">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="pulse" />Independent open-source laboratory <span className="kicker-line" /> EST. 2026</div>
        <h1>Building tools.<br /><em>Sharing knowledge.</em><br />Open by design.</h1>
        <p>Independent software projects built to solve real problems, improve developer workflows, and contribute to the open-source ecosystem.</p>
        <div className="hero-actions"><a className="button button-solid" href="#projects">Explore projects <ArrowUpRight /></a><a className="button button-ghost" href="https://github.com/aks1727" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a></div>
      </div>
      <div className="hero-visual"><RunnerPreview /><div className="hero-index">01 <span>/</span> 04</div><div className="axis axis-x" /><div className="axis axis-y" /></div>
      <div className="hero-foot"><span>SCROLL TO EXPLORE</span><i /><span>AKS / OPEN SYSTEMS</span></div>
    </section>

    <section className="featured-section" id="featured">
      <div className="shell"><SectionLabel index="01">Featured release</SectionLabel><Reveal className="featured-layout">
        <div className="featured-copy"><p className="eyebrow">{featured.type} <span /> v{featured.version}</p><h2>Run code.<br /><em>Keep your flow.</em></h2><p className="large-copy">{featured.extendedDescription}</p><div className="meta-strip"><div><span>Publisher</span><b>{featured.publisher}</b></div><div><span>Status</span><b><i className="live-dot" /> {featured.status}</b></div></div><div className="feature-actions"><Link className="text-link" href={`/projects/${featured.slug}`}>Enter project briefing <ArrowUpRight /></Link><a className="text-link quiet" href={featured.repository} target="_blank" rel="noreferrer">Repository <GithubIcon /></a></div></div>
        <div className="feature-schematic"><div className="schematic-top"><span>VAI/CP-01</span><i /><span>EXECUTION SYSTEM</span></div><div className="schematic-core"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="core-mark">&gt;_</div><span className="node node-a">C++</span><span className="node node-b">Java</span><span className="node node-c">Python</span></div><div className="schematic-bottom"><span>01 input</span><i /><span>02 process</span><i /><span>03 output</span></div></div>
      </Reveal></div>
    </section>

    <section className="projects-section shell" id="projects"><SectionLabel index="02">Project registry</SectionLabel><Reveal className="section-heading"><div><h2>A small, deliberate<br /><em>collection in motion.</em></h2></div><p>Each project begins with a useful constraint, then stays open to the people who rely on it. The registry is built to grow without losing its focus.</p></Reveal><ProjectDirectory projects={projects} /></section>

    <section className="technologies-section" id="technologies"><div className="shell"><SectionLabel index="03">Technology field</SectionLabel><Reveal className="technology-header"><h2>Built in the<br /><em>languages of work.</em></h2><p>A living cross-section of the tools behind every published project.</p></Reveal><div className="technology-matrix">{allTechnologies.map((technology, index) => <Reveal key={technology} delay={index * 0.035} className="technology-cell"><span>{String(index + 1).padStart(2, "0")}</span><strong>{technology}</strong><i>↗</i></Reveal>)}</div></div></section>

    <section className="contribute-section shell" id="contribute"><Reveal className="contribute-frame"><div className="contribute-serial">OPEN / SOURCE<br />PROTOCOL</div><div><p className="eyebrow">04 / Contribute</p><h2>Useful software<br />is a <em>shared practice.</em></h2></div><div className="contribute-right"><p>Every repository is an invitation to make something clearer, more resilient, or more useful for the next developer.</p><a className="button button-solid" href={featured.repository} target="_blank" rel="noreferrer">Explore repositories <ArrowUpRight /></a></div><div className="contribution-paths"><a href={`${featured.repository}/issues`} target="_blank" rel="noreferrer"><span>01</span> Report a bug <ArrowUpRight /></a><a href={`${featured.repository}/issues`} target="_blank" rel="noreferrer"><span>02</span> Suggest improvements <ArrowUpRight /></a><a href={`${featured.repository}/pulls`} target="_blank" rel="noreferrer"><span>03</span> Submit a pull request <ArrowUpRight /></a></div></Reveal></section>
  </main>;
}
