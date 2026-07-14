/* =========================
BUTTONS
========================= */

.button-group{
display:flex;
flex-direction:column;
gap:18px;
margin-top:35px;
}

.join-btn,
.big-btn,
.mega-btn{

display:block;
width:100%;

padding:20px;

text-align:center;

text-decoration:none;

font-size:22px;

font-weight:700;

color:#fff;

border-radius:60px;

background:linear-gradient(90deg,#ff0080,#ff6600,#ffd700);

background-size:300%;

animation:gradientMove 5s linear infinite;

box-shadow:0 0 25px rgba(255,120,0,.45);

transition:.35s;

}

.join-btn:hover,
.big-btn:hover,
.mega-btn:hover{

transform:translateY(-4px) scale(1.03);

box-shadow:0 0 40px rgba(255,170,0,.8);

}

.secondary{

background:linear-gradient(90deg,#00d2ff,#3a7bd5);

}

@keyframes gradientMove{

0%{
background-position:0%;
}

100%{
background-position:100%;
}

}

/* =========================
STATS
========================= */

.stats{

display:grid;

grid-template-columns:repeat(3,1fr);

gap:18px;

margin-top:35px;

}

.box{

background:rgba(255,255,255,.08);

padding:20px;

border-radius:18px;

border:1px solid rgba(255,255,255,.08);

}

.box h2{

font-size:32px;

color:#00ffe5;

margin-bottom:8px;

}

.box span{

opacity:.85;

}

/* =========================
FEATURES
========================= */

.features,
.about,
.counter-section,
.final-cta{

padding:70px 20px;

}

.features h2,
.about h2,
.counter-section h2{

text-align:center;

font-size:42px;

margin-bottom:45px;

}

.feature-grid{

display:grid;

grid-template-columns:repeat(auto-fit,minmax(250px,1fr));

gap:25px;

max-width:1200px;

margin:auto;

}

.feature-card{

background:rgba(255,255,255,.06);

padding:28px;

border-radius:22px;

text-align:center;

transition:.35s;

border:1px solid rgba(255,255,255,.08);

}

.feature-card:hover{

transform:translateY(-8px);

box-shadow:0 0 30px rgba(0,255,255,.18);

}

.icon{

font-size:45px;

margin-bottom:18px;

}

.feature-card h3{

margin-bottom:12px;

font-size:24px;

}

.feature-card p{

opacity:.85;

line-height:1.7;

}

/* =========================
ABOUT
========================= */

.about-card{

max-width:950px;

margin:auto;

background:rgba(255,255,255,.06);

padding:45px;

border-radius:28px;

text-align:center;

}

.about-points{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:18px;

margin:35px 0;

}

.point{

background:#111;

padding:16px;

border-radius:14px;

}

/* =========================
COUNTERS
========================= */

.counter-grid{

display:grid;

grid-template-columns:repeat(auto-fit,minmax(220px,1fr));

gap:22px;

max-width:1100px;

margin:auto;

}

.counter-box{

background:#111;

padding:30px;

border-radius:20px;

text-align:center;

}

.counter-box h3{

font-size:38px;

color:#00ffe5;

margin-bottom:10px;

}

/* =========================
FOOTER
========================= */

footer{

padding:60px 20px;

text-align:center;

background:#050505;

border-top:1px solid rgba(255,255,255,.08);

}

.footer-logo img{

width:180px;

border-radius:18px;

margin-bottom:20px;

}

.footer-btn{

display:inline-block;

margin-top:25px;

padding:16px 45px;

border-radius:50px;

background:#00d2ff;

color:#fff;

text-decoration:none;

font-weight:700;

transition:.3s;

}

.footer-btn:hover{

transform:scale(1.05);

}

/* =========================
RESPONSIVE
========================= */

@media(max-width:768px){

.hero h1{

font-size:36px;

}

.hero p{

font-size:17px;

}

.logo{

width:230px;

}

.stats{

grid-template-columns:1fr;

}

.about-points{

grid-template-columns:1fr;

}

.features h2,
.about h2,
.counter-section h2{

font-size:30px;

}

.join-btn,
.big-btn,
.mega-btn{

font-size:18px;

padding:18px;

}

}