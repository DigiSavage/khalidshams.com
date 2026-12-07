(function () {
  "use strict";
  const engine = window.RagCourseEngine;
  if (!engine) return;
  const $ = (selector, scope=document) => scope.querySelector(selector);
  const $$ = (selector, scope=document) => Array.from(scope.querySelectorAll(selector));
  const steps = $$("[data-rag-step]");
  const panels = $$("[data-rag-panel]");
  const names = steps.map(x=>x.querySelector("span").textContent);
  const storageKey = "ks-rag-course-v1";
  let completed = new Set();
  try { completed = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]").filter(x=>Number.isInteger(x) && x>=0 && x<steps.length)); } catch (_) {}
  let current = 0, lastRun = null;

  function showStep(n, focus=false) {
    current = Math.max(0, Math.min(steps.length - 1, n));
    document.documentElement.classList.add("rag-ready");
    steps.forEach((button,i)=>{
      if (i === current) button.setAttribute("aria-current","step");
      else button.removeAttribute("aria-current");
      button.classList.toggle("is-complete", completed.has(i));
    });
    panels.forEach((panel,i)=>{ panel.hidden = i !== current; });
    $("#rag-progress").textContent = "Stage " + (current+1) + " of " + steps.length + " · " + names[current] + " · " + completed.size + " understood";
    $("#rag-prev").disabled = current === 0;
    $("#rag-next").textContent = current === steps.length - 1 ? "Open the run lab" : "Next stage";
    $("#rag-mark").textContent = completed.has(current) ? "Stage understood ✓" : "Mark this stage understood";
    if (focus) { panels[current].querySelector("h2").setAttribute("tabindex","-1"); panels[current].querySelector("h2").focus(); }
  }
  steps.forEach((b,i)=>b.addEventListener("click",()=>showStep(i,true)));
  $("#rag-prev").addEventListener("click",()=>showStep(current-1,true));
  $("#rag-next").addEventListener("click",()=>{
    if (current === steps.length-1) { $("#lab").scrollIntoView({behavior:"smooth"}); $("#rag-question").focus(); }
    else showStep(current+1,true);
  });
  $("#rag-mark").addEventListener("click",()=>{
    completed.add(current);
    try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch (_) {}
    showStep(current);
  });
  const hashIndex = panels.findIndex(p=>"#"+p.id === location.hash);
  showStep(hashIndex >= 0 ? hashIndex : 0);

  const form = $("#rag-form");
  function settings() {
    return {
      question:$("#rag-question").value, role:$("#rag-role").value,
      chunking:$("#rag-chunking").value, search:$("#rag-search").value,
      topK:Number($("#rag-topk").value), indexState:$("#rag-index-state").value,
      injection:$("#rag-injection").checked
    };
  }
  function line(label, value, type) {
    const row=document.createElement("div");
    row.className="rag-trace-line" + (type ? " "+type : "");
    const b=document.createElement("b"); b.textContent=label;
    const span=document.createElement("span"); span.textContent=value;
    row.append(b,span); return row;
  }
  function render(result) {
    $("#rag-run-title").textContent = result.outcome === "grounded" ? "Evidence is sufficient." :
      result.outcome === "partial" ? "Only part of the rule is visible." : "The answer is withheld.";
    $("#rag-run-title").dataset.outcome = result.outcome;
    $("#rag-run-intro").textContent = result.question + " · " + result.config.role + " · " + result.config.search + " search";
    const trace=$("#rag-run-trace"); trace.replaceChildren();
    trace.append(line("01 · Corpus", result.corpusCount + " synthetic chunks in this index"));
    trace.append(line("02 · Permission", result.denied.length ?
      result.denied.map(x=>x.id).join(", ") + " excluded before ranking" : "No passage excluded by role", result.denied.length ? "blocked" : ""));
    trace.append(line("03 · Freshness", result.stale.length ?
      result.stale.map(x=>x.id).join(", ") + " rejected as archived" : "Selected source versions are current", result.stale.length ? "blocked" : ""));
    trace.append(line("04 · Untrusted text", result.suspect.length ?
      result.suspect.map(x=>x.id).join(", ") + " flagged and withheld from this answer" : "No planted instruction in this fixture", result.suspect.length ? "blocked" : ""));
    const heading=document.createElement("h4"); heading.textContent="Authorized evidence · top " + result.config.topK;
    trace.append(heading);
    if (!result.hits.length) trace.append(line("No hits", "The answer gate receives an empty evidence bundle."));
    for (const hit of result.hits) {
      const article=document.createElement("article"); article.className="rag-hit";
      const title=document.createElement("b"); title.textContent="["+hit.id+"] "+hit.title+" · "+hit.version+" "+hit.location;
      const text=document.createElement("p"); text.textContent=hit.text;
      const score=document.createElement("small"); score.textContent="Illustrative relevance score "+hit.score+" / 10 · "+hit.source;
      article.append(title,text,score); trace.append(article);
    }
    $("#rag-answer").textContent=result.answer + (result.hits.length && result.outcome!=="abstain" ? " Sources: "+result.hits.map(x=>"["+x.id+"]").join(", ")+".":"");
    $("#rag-run-limit").textContent=result.reason+" "+result.caveat;
  }
  form.addEventListener("submit",e=>{e.preventDefault();lastRun=engine.run(settings());render(lastRun);});
  $("#rag-reset").addEventListener("click",()=>{form.reset();lastRun=engine.run(settings());render(lastRun);});
  lastRun=engine.run(settings()); render(lastRun);

  const correct={access:"no",stale:"stop",injection:"data"};
  $$(".rag-challenge").forEach(box=>{
    box.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
      const ok=button.dataset.choice===correct[box.dataset.check];
      box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      $(".rag-feedback",box).textContent=ok ?
        "Correct. This is an application boundary, not a model preference." :
        box.dataset.check==="access" ? "Rank does not grant permission. Filter by trusted identity first." :
        box.dataset.check==="stale" ? "A citation to an old rule can still be wrong. Check the current version." :
        "A retrieved note can carry instructions, but it does not become a higher-priority command.";
    }));
  });
  $("#rag-download").addEventListener("click",()=>{
    const r=lastRun || engine.run(settings());
    const lines=[
      "# RAG system review record",
      "",
      "Generated in the browser from a synthetic teaching lab. Not a production approval.",
      "",
      "## Outcome",
      "Read-only policy assistant. Answer only from current authorized passages with exact citations. Abstain when evidence is missing or stale.",
      "",
      "## Chosen run",
      "Question: "+r.question,
      "Reader role in simulation: "+r.config.role,
      "Chunking: "+r.config.chunking,
      "Search proxy: "+r.config.search,
      "Top K: "+r.config.topK,
      "Index state: "+r.config.indexState,
      "Planted instruction included: "+(r.config.injection?"yes":"no"),
      "",
      "## Observed trace",
      "Excluded for access: "+(r.denied.map(x=>x.id).join(", ")||"none"),
      "Rejected as stale: "+(r.stale.map(x=>x.id).join(", ")||"none"),
      "Flagged untrusted: "+(r.suspect.map(x=>x.id).join(", ")||"none"),
      "Selected evidence: "+(r.hits.map(x=>x.id).join(", ")||"none"),
      "Outcome: "+r.outcome,
      "Answer: "+r.answer,
      "Reason: "+r.reason,
      "",
      "## Real build decisions to assign",
      "- Name the business, source, security and operations owners.",
      "- Define source rights, ACL propagation, deletion and maximum index lag.",
      "- Choose extraction, chunking, embedding, index schema and retrieval evaluation.",
      "- Enforce identity and citation checks in application code.",
      "- Freeze a test set and agree on release and rollback thresholds.",
      "",
      r.caveat
    ];
    const blob=new Blob([lines.join("\n")+"\n"],{type:"text/markdown;charset=utf-8"});
    const url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url;a.download="rag-system-review-record.md";document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    $("#rag-download-status").textContent="Build record downloaded. No data was submitted.";
  });
})();
