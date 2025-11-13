// --- Dataset (20 candidates, 4 groups) ---
const DATA = [
    // Scan-Tech (5)
    {Candidate:"Aldo Stevens", Scrum:"Mini presentation", DevGroup:"Scan-Tech", Attendance:5, Communication:4, Accountability:4, CreativityOwnership:3, ProjectDelivery:4, TechSkills:4},
    {Candidate:"Charlton Steenkamp", Scrum:"Mini presentation", DevGroup:"Scan-Tech", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:3, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Olona Mqongwana", Scrum:"Mini presentation", DevGroup:"Scan-Tech", Attendance:3, Communication:3, Accountability:3, CreativityOwnership:4, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Nontobeko Nkomo", Scrum:"Mini presentation", DevGroup:"Scan-Tech", Attendance:2, Communication:2, Accountability:2, CreativityOwnership:2, ProjectDelivery:2, TechSkills:2},
    {Candidate:"Siyanda Dube", Scrum:"Mini presentation", DevGroup:"Scan-Tech", Attendance:4, Communication:3, Accountability:4, CreativityOwnership:3, ProjectDelivery:3, TechSkills:4},
    
    // PinCoders (5)
    {Candidate:"Anele Ngcatshe", Scrum:"Mini presentation", DevGroup:"PinCoders", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:3, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Ceshia Williams", Scrum:"Mini presentation", DevGroup:"PinCoders", Attendance:3, Communication:2, Accountability:3, CreativityOwnership:2, ProjectDelivery:2, TechSkills:2},
    {Candidate:"Lwazi Nhleko", Scrum:"Mini presentation", DevGroup:"PinCoders", Attendance:3, Communication:2, Accountability:2, CreativityOwnership:2, ProjectDelivery:2, TechSkills:2},
    {Candidate:"Thando Valley", Scrum:"Mini presentation", DevGroup:"PinCoders", Attendance:4, Communication:3, Accountability:4, CreativityOwnership:3, ProjectDelivery:4, TechSkills:4},
    {Candidate:"Zanele Gulwa", Scrum:"Mini presentation", DevGroup:"PinCoders", Attendance:3, Communication:3, Accountability:3, CreativityOwnership:2, ProjectDelivery:2, TechSkills:3},
    
    // HTML Pioneers (5)
    {Candidate:"Aphiwe Tyhalisi", Scrum:"Mini presentation", DevGroup:"HTML Pioneers", Attendance:5, Communication:4, Accountability:4, CreativityOwnership:3, ProjectDelivery:4, TechSkills:4},
    {Candidate:"Ashura Noordien", Scrum:"Mini presentation", DevGroup:"HTML Pioneers", Attendance:3, Communication:2, Accountability:2, CreativityOwnership:2, ProjectDelivery:2, TechSkills:2},
    {Candidate:"Layola Mbula", Scrum:"Mini presentation", DevGroup:"HTML Pioneers", Attendance:5, Communication:4, Accountability:4, CreativityOwnership:4, ProjectDelivery:4, TechSkills:4},
    {Candidate:"Mdumiseni Radebe", Scrum:"Mini presentation", DevGroup:"HTML Pioneers", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:3, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Athandile Nkcaza", Scrum:"Mini presentation", DevGroup:"HTML Pioneers", Attendance:4, Communication:3, Accountability:4, CreativityOwnership:3, ProjectDelivery:3, TechSkills:4},
    
    // A-Green Culture (5)
    {Candidate:"Amahle Ngongeni", Scrum:"Mini presentation", DevGroup:"A-Green Culture", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:2, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Inganathi Mpahleni", Scrum:"Mini presentation", DevGroup:"A-Green Culture", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:3, ProjectDelivery:3, TechSkills:3},
    {Candidate:"Mika'eel Albertyn", Scrum:"Mini presentation", DevGroup:"A-Green Culture", Attendance:5, Communication:4, Accountability:4, CreativityOwnership:4, ProjectDelivery:4, TechSkills:5},
    {Candidate:"Naelin Churches", Scrum:"Mini presentation", DevGroup:"A-Green Culture", Attendance:5, Communication:4, Accountability:4, CreativityOwnership:4, ProjectDelivery:4, TechSkills:4},
    {Candidate:"Phola Mavumengwana", Scrum:"Mini presentation", DevGroup:"A-Green Culture", Attendance:4, Communication:3, Accountability:3, CreativityOwnership:3, ProjectDelivery:3, TechSkills:3}
];

// Helpers
const fmt = (v, d=2) => (v==null || isNaN(v)) ? "N/A" : Number(v).toFixed(d);
const unique = arr => Array.from(new Set(arr));

function softSkillAvg(r){ 
    return (r.Communication + r.Accountability + r.CreativityOwnership) / 3; 
}

function overallAvg(r){
    return (r.Attendance + r.Communication + r.Accountability + r.CreativityOwnership + r.ProjectDelivery + r.TechSkills) / 6;
}

function isAtRisk(r){
    return (r.Attendance<=2 || r.Communication<=2 || r.Accountability<=2 || r.CreativityOwnership<=2 || r.ProjectDelivery<=2 || r.TechSkills<=2);
}

function category(r){
    if(isAtRisk(r)) return "At-risk";
    const avg = overallAvg(r);
    if(avg >= 4) return "Excellent";
    if(avg >= 2.5 && avg <= 3.5) return "Moderate";
    return "Moderate";
}

function colorByCategory(cat){
    return cat==="At-risk" ? "#e76f51" : (cat==="Excellent" ? "#2a9d8f" : "#e9c46a");
}// Fil
ters
const groupSel = document.getElementById('groupSel');
const weekSel  = document.getElementById('weekSel');
const searchIn = document.getElementById('searchIn');
const resetBtn = document.getElementById('resetBtn');

function initFilters() {
    const groups = ["All", ...unique(DATA.map(d=>d.DevGroup)).sort()];
    const weeks  = ["All", ...unique(DATA.map(d=>d.Scrum)).sort()];
    
    groupSel.innerHTML = groups.map(g=>`<option value="${g}">${g}</option>`).join('');
    weekSel.innerHTML  = weeks.map(w=>`<option value="${w}">${w}</option>`).join('');
    
    groupSel.value = "All"; 
    weekSel.value = "All"; 
    searchIn.value = "";
}

function filterData() {
    const group = groupSel.value;
    const week = weekSel.value;
    const q = searchIn.value.trim().toLowerCase();
    
    return DATA.filter(r => {
        const okG = group==="All" ? true : r.DevGroup===group;
        const okW = week==="All" ? true : String(r.Scrum)===String(week);
        const okQ = q==="" ? true : String(r.Candidate).toLowerCase().includes(q);
        return okG && okW && okQ;
    });
}

// KPIs
function renderKPIs(rows) {
    const el = document.getElementById('kpiRow');
    
    const avg = key => {
        const vals = rows.map(r=>r[key]).filter(v=>v!=null && !isNaN(v));
        return vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : NaN;
    };
    
    const att = avg("Attendance");
    const acc = avg("Accountability");
    const workReady = rows.length ? (rows.filter(r=>r.TechSkills>=4).length/rows.length*100) : NaN;
    const needsSupport = rows.length ? (rows.filter(r=>isAtRisk(r)).length/rows.length*100) : NaN;
    
    el.innerHTML = `
        <div class="kpi attendance">
            <div class="label">Average attendance</div>
            <div class="value">${fmt(att)} / 5</div>
        </div>
        <div class="kpi accountability">
            <div class="label">Average accountability</div>
            <div class="value">${fmt(acc)} / 5</div>
        </div>
        <div class="kpi workready">
            <div class="label">Work‑ready (Tech ≥ 4)</div>
            <div class="value">${isNaN(workReady)?"N/A":Math.round(workReady)}%</div>
        </div>
        <div class="kpi support">
            <div class="label">Needs support (≤2 in any)</div>
            <div class="value">${isNaN(needsSupport)?"N/A":Math.round(needsSupport)}%</div>
        </div>
        <div class="kpi candidates">
            <div class="label">Candidates in view</div>
            <div class="value">${rows.length}</div>
        </div>
    `;
}// Chart 1: 
Overall Category Distribution (Donut)
function renderOverallCategory(rows) {
    const cats = rows.map(category);
    const labels = ["Excellent","Moderate","At-risk"];
    const counts = labels.map(l => cats.filter(c => c===l).length);
    const colors = ["#2a9d8f","#e9c46a","#e76f51"];
    
    const data = [{
        type: "pie",
        labels: labels,
        values: counts,
        hole: 0.45,
        marker: {colors: colors},
        textinfo: "label+percent",
        hovertemplate: "%{label}: %{value} candidates<extra></extra>"
    }];
    
    const layout = { 
        margin: {l:20,r:20,t:10,b:10}, 
        template: "plotly_white", 
        showlegend: true 
    };
    
    Plotly.newPlot("overallDist", data, layout, {responsive:true});
}

// Chart 2: Group Comparison by Category (Clustered Bar)
function renderGroupComparison(rows) {
    const groups = Array.from(new Set(rows.map(r => r.DevGroup)));
    const categories = ["Excellent","Moderate","At-risk"];
    const colorMap = {"Excellent":"#2a9d8f","Moderate":"#e9c46a","At-risk":"#e76f51"};
    
    const countsByGroupCat = (group, cat) =>
        rows.filter(r => r.DevGroup===group && category(r)===cat).length;
    
    const traces = categories.map(cat => ({
        type: "bar",
        name: cat,
        x: groups,
        y: groups.map(g => countsByGroupCat(g, cat)),
        marker: {color: colorMap[cat]},
        hovertemplate: "%{x}<br>"+cat+": %{y}<extra></extra>"
    }));
    
    const layout = {
        barmode: "group",
        margin: {l:40,r:20,t:10,b:40},
        yaxis: {title: "Candidates"},
        xaxis: {title: "Dev group"},
        template: "plotly_white",
        legend: {orientation: "h", y: -0.2}
    };
    
    Plotly.newPlot("groupCompare", traces, layout, {responsive:true});
}// Ch
art 3: Criteria Averages (Radar)
function renderCriteriaRadar(rows) {
    const criteria = ["Attendance","Communication","Accountability","CreativityOwnership","ProjectDelivery","TechSkills"];
    const labels = ["Attendance","Communication","Accountability","Creativity & Ownership","Project Delivery","Tech Skills"];
    
    const means = criteria.map(c => {
        const vals = rows.map(r => r[c]).filter(v => v!=null && !isNaN(v));
        return vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
    });
    
    const data = [{
        type: "scatterpolar",
        r: means,
        theta: labels,
        fill: "toself",
        name: "Cohort average",
        marker: {color: "#3f8abf"}  // muted blue
    }];
    
    const layout = {
        polar: { radialaxis: { visible: true, range: [1,5] } },
        showlegend: false,
        margin:{l:40,r:20,t:10,b:40},
        template:"plotly_white"
    };
    
    Plotly.newPlot("criteriaRadar", data, layout, {responsive:true});
}

// Chart 4: Tech vs Soft Skills Scatter (hover-only names)
function renderTechSoftScatter(rows) {
    const data = [{
        type: "scatter",
        mode: "markers",
        x: rows.map(r => r.TechSkills),
        y: rows.map(r => softSkillAvg(r)),
        text: rows.map(r => r.Candidate),
        marker: {
            size: rows.map(r => Math.max(14, r.Attendance * 2)),      // larger points for readability
            color: rows.map(r => colorByCategory(category(r))),
            line: {width: 1, color: "#4b5563"}                         // slate border
        },
        hovertemplate: "<b>%{text}</b><br>Tech: %{x}<br>Soft (avg): %{y:.2f}<extra></extra>"
    }];
    
    const layout = {
        xaxis: {title: "Tech Skills", range: [1,5], gridcolor: "#e5e7eb"},
        yaxis: {title: "Soft Skills (avg)", range: [1,5], gridcolor: "#e5e7eb"},
        margin: {l:50,r:20,t:10,b:50},
        template: "plotly_white",
        showlegend: false
    };
    
    Plotly.newPlot("techSoftScatter", data, layout, {responsive:true});
}/
/ Data table with color-coded rows
function renderTable(rows){
    const wrap = document.getElementById("tableWrap");
    const headers = ["Candidate","DevGroup","Scrum","Attendance","Communication","Accountability","Creativity & Ownership","Project Delivery","Tech Skills","Category"];
    
    wrap.innerHTML = `
        <table>
            <thead>
                <tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${rows.map(r => {
                    const cat = category(r);
                    const cls = cat === "At-risk" ? "at-risk" : (cat === "Excellent" ? "excellent" : "moderate");
                    return `<tr class="${cls}">
                        <td>${r.Candidate}</td>
                        <td>${r.DevGroup}</td>
                        <td>${r.Scrum}</td>
                        <td>${r.Attendance}</td>
                        <td>${r.Communication}</td>
                        <td>${r.Accountability}</td>
                        <td>${r.CreativityOwnership}</td>
                        <td>${r.ProjectDelivery}</td>
                        <td>${r.TechSkills}</td>
                        <td>${cat}</td>
                    </tr>`;
                }).join("")}
            </tbody>
        </table>
    `;
}

// Orchestrate updates
function update() {
    const rows = filterData();
    renderKPIs(rows);
    renderOverallCategory(rows);
    renderGroupComparison(rows);
    renderCriteriaRadar(rows);
    renderTechSoftScatter(rows);
    renderTable(rows);
}

// Init
initFilters();
update();

// Events
groupSel.addEventListener('change', update);
weekSel.addEventListener('change', update);
searchIn.addEventListener('input', () => {
    clearTimeout(window.__searchTimer);
    window.__searchTimer = setTimeout(update, 200);
});
resetBtn.addEventListener('click', () => {
    initFilters();
    update();
});