/* ==========================================================
   Jonathan OS — tiny window manager
   ========================================================== */

/* ---------- App definitions ---------- */
const APPS = {
  home: {
    title: 'Home — Who am I?',
    icon: '🏠',
    body: `
      <h1>Who am I?</h1>
      <p>My name is Jonathan Steadman, and I am not merely a user of Linux and open-source software—I am a passionate advocate, a developer, and a firm believer in the philosophy of freedom, transparency, and community that underpins the entire open-source movement. My journey into the world of free operating systems began when I was just 16 years old, a curious teenager with a modest laptop and a desire to truly understand the technology I was using every day.</p>
      <p>Now, at 23 years old, I have spent seven formative years immersed in the Linux ecosystem—seven years of learning, building, failing, troubleshooting, and ultimately thriving in an environment that rewards curiosity and punishes complacency. Today, I run Linux Mint as my primary and only operating system.</p>
      <p>I have actively contributed to the open-source community through projects like <strong>NemoS</strong>, a text-based editor for the terminal, and through videos and writings about alternative operating systems.</p>
      <p>My name is Jonathan Steadman, and I am proud to be part of this movement. The best is yet to come.</p>
      <p>
        <a class="btn" href="https://jonathan-linux.itch.io/" target="_blank" rel="noopener">Check out my projects</a>
        <a class="btn" href="https://github.com/ToothedTomb" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" href="https://www.youtube.com/@JonathanSteadman2003" target="_blank" rel="noopener">YouTube</a>
        <a class="btn" href="https://www.linkedin.com/in/jonathan-steadman-b4846a19b/" target="_blank" rel="noopener">LinkedIn</a>
      </p>
      <h2>Watch one of my videos</h2>
      <iframe src="https://www.youtube-nocookie.com/embed/RF-jYMTbFOU?si=nkZe6gEEu9YzP2F0"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  sysinfo: {
    title: 'My System Information',
    icon: '🖥️',
    body: `
      <h1>My System Information</h1>
      <p class="sysinfo-updated">Fastfetch snapshot · 20/12/26</p>

      <div class="sysinfo-fastfetch">
        <div class="ff-prompt">
          <div>Welcome to fish, the friendly interactive shell</div>
          <div>Type <strong>help</strong> for instructions on how to use fish</div>
          <div class="ff-command"><span class="ff-user">jonathansteadman@jonathansteadman-desktop</span> <span class="ff-path">~&gt;</span> fastfetch</div>
        </div>
        <div class="ff-main">
          <pre class="ff-logo" aria-hidden="true">             ...-:::::-...
          .-MMMMMMMMMMMMMMM-.
      .-MMMM&#96;..-:::::::-..&#96;MMMM-.
    .:MMMM.:MMMMMMMMMMMMMMM:.MMMM:.
   -MMM-M---MMMMMMMMMMMMMMMMMMM.MMM-
 &#96;:MMM:MM&#96;  :MMMM:....::-...-MMMM:MMM:&#96;
 :MMM:MMM&#96;  :MM:&#96;  &#96;&#96;    &#96;&#96;  &#96;:MMM:MMM:
.MMM.MMMM&#96;  :MM.  -MM.  .MM-  &#96;MMMM.MMM.
:MMM:MMMM&#96;  :MM.  -MM-  .MM:  &#96;MMMM-MMM:
:MMM:MMMM&#96;  :MM.  -MM-  .MM:  &#96;MMMM:MMM:
.MMM.MMMM&#96;  :MM:--:MM:--:MM:  &#96;MMMM.MMM.
 :MMM:MMM-  &#96;-MMMMMMMMMMMM-&#96;  -MMM-MMM:
  :MMM:MMM:&#96;                &#96;:MMM:MMM:
   .MMM.MMMM:--------------:MMMM.MMM.
     '-MMMM.-MMMMMMMMMMMMMMM-.MMMM-'
       '.-MMMM&#96;&#96;--:::::--&#96;&#96;MMMM-.'
            '-MMMMMMMMMMMMM-'
               &#96;&#96;-:::::-&#96;&#96;</pre>
          <div class="ff-right">
            <div class="ff-info">
              <div class="ff-head">jonathansteadman@jonathansteadman-desktop</div>
              <div class="ff-rule">-----------------------------------------</div>
              <span class="ff-key">OS:</span><span class="ff-val">Linux Mint 27 x86_64</span>
              <span class="ff-key">Kernel:</span><span class="ff-val">Linux 7.0.0-48-generic</span>
              <span class="ff-key">Uptime:</span><span class="ff-val">3 hours, 17 mins</span>
              <span class="ff-key">Packages:</span><span class="ff-val">3730 (dpkg), 13 (flatpak-system), 7 (flatpak)</span>
              <span class="ff-key">Shell:</span><span class="ff-val">fish 4.2.1</span>
              <span class="ff-key">Display (H238):</span><span class="ff-val">1920x1080 in 24", 60 Hz [External]</span>
              <span class="ff-key">DE:</span><span class="ff-val">Cinnamon 6.8.7</span>
              <span class="ff-key">WM:</span><span class="ff-val">Muffin (X11)</span>
              <span class="ff-key">WM Theme:</span><span class="ff-val">Mint-Y-Dark-Pink (Mint-Y)</span>
              <span class="ff-key">Theme:</span><span class="ff-val">Mint-Y-Dark-Pink [GTK2/3/4]</span>
              <span class="ff-key">Icons:</span><span class="ff-val">Yaru-magenta-dark [GTK2/3/4]</span>
              <span class="ff-key">Font:</span><span class="ff-val">Ubuntu (10pt) [GTK2/3/4]</span>
              <span class="ff-key">Cursor:</span><span class="ff-val">Bibata-Modern-Classic (24px)</span>
              <span class="ff-key">Terminal:</span><span class="ff-val">velocity</span>
              <span class="ff-key">CPU:</span><span class="ff-val">Intel(R) Core(TM) i3-3240 (4) @ 3.40 GHz</span>
              <span class="ff-key">GPU:</span><span class="ff-val">NVIDIA GeForce GTX 750 [Discrete]</span>
              <span class="ff-key">Memory:</span><span class="ff-val">4.44 GiB / 7.71 GiB (58%)</span>
              <span class="ff-key">Swap:</span><span class="ff-val">2.00 GiB / 2.00 GiB (100%)</span>
              <span class="ff-key">Disk (/):</span><span class="ff-val">767.55 GiB / 937.33 GiB (82%) - ext4</span>
              <span class="ff-key">Local IP (enp3s0):</span><span class="ff-val">192.168.0.107/24</span>
              <span class="ff-key">Locale:</span><span class="ff-val">en_US.UTF-8</span>
            </div>
            <div class="ff-palette" aria-hidden="true">
              <span style="background:#4b4b52"></span><span style="background:#e06c75"></span><span style="background:#98c379"></span><span style="background:#e5c07b"></span><span style="background:#61afef"></span><span style="background:#c678dd"></span><span style="background:#56b6c2"></span><span style="background:#dcdfe4"></span>
            </div>
          </div>
        </div>
      </div>

      <h2>My future upgrade plans</h2>
      <ul>
        <li>Memory: DDR 3 8GB → DDR 3 16GB</li>
        <li>CPU: Intel i3-3240 → Intel i5-3570</li>
      </ul>
    `
  },

  education: {
    title: 'My Education',
    icon: '🎓',
    body: `
      <h1>My Education</h1>
      <p>The computing education I have gained prepares me to work as a qualified IT professional.</p>

      <h2>It Academy — Belarus</h2>
      <p>I have successfully completed the Development of web applications in Python course, and I am also studying AI in Development. In the future, I want to pursue Linux System Administration.</p>
      <p><a class="btn" href="https://www.it-academy.by/course/python-developer/pt-python-developer/" target="_blank" rel="noopener">Development of web applications in Python</a></p>
      <img src="Assets/Pythondegree.png" alt="Python Degree from IT Academy" class="cert-image">

      <h3>AI in Development (ИИ в разработке)</h3>
      <p>An applied, remote course covering how to use AI and large language models in everyday software development: prompt engineering, AI-assisted code and API generation, debugging and log analysis, unit and integration test generation, technical documentation, local LLMs with Ollama and LM Studio, and building RAG systems for documentation and codebases.</p>
      <p><a class="btn" href="https://www.it-academy.by/course/ii-v-razrabotke/ii-v-razrabotke/" target="_blank" rel="noopener">AI in Development</a></p>

      <h2>Bath College — England</h2>

      <h3>PEARSON BTEC LEVEL 3 NATIONAL EXTENDED DIPLOMA in INFORMATION TECHNOLOGY (July 2023)</h3>
      <table class="grades-table">
        <thead><tr><th>Subject</th><th>Credits</th><th>Grade</th></tr></thead>
        <tbody>
          <tr><td>Information Technology Systems</td><td>12.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Creating Systems to Manage Information</td><td>9.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Using Social Media in Business</td><td>9.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Programming</td><td>9.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Website Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Mobile Apps Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>IT Project Management</td><td>9.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Cyber Security and Incident Management</td><td>12.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>IT Service Delivery</td><td>12.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Data Modelling</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Computer Games Development</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Customising and Integrating Applications</td><td>6.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Enterprise in IT</td><td>6.0</td><td class="grade-merit">MERIT</td></tr>
        </tbody>
      </table>
      <p class="overall">🏅 Overall: DISTINCTION - DISTINCTION - DISTINCTION</p>

      <h3>PEARSON BTEC LEVEL 1 INTRODUCTORY DIPLOMA in INFORMATION TECHNOLOGY (August 2020)</h3>
      <table class="grades-table">
        <thead><tr><th>Subject</th><th>Hours</th><th>Grade</th></tr></thead>
        <tbody>
          <tr><td>Being Organised</td><td>30.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Developing a Personal Progression Plan</td><td>30.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Working with Others</td><td>30.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Researching a Topic</td><td>30.0</td><td class="grade-pass">PASS</td></tr>
          <tr><td>Using Digital Communication Technologies</td><td>40.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Solving Technical IT Problems</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Creating a Spreadsheet to Solve Problems</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
          <tr><td>Creating a Computer Program</td><td>40.0</td><td class="grade-dist">DISTINCTION</td></tr>
          <tr><td>Creating a Digital Animated Graphic</td><td>40.0</td><td class="grade-merit">MERIT</td></tr>
        </tbody>
      </table>

      <h3>BTEC FIRST EXTENDED CERTIFICATE in INFORMATION AND CREATIVE TECHNOLOGY — LEVEL 2 (June 2021)</h3>
      <p class="overall">Double Grade: DISTINCTION - DISTINCTION</p>

      <p><a class="btn" href="https://www.linkedin.com/posts/jonathan-steadman-b4846a19b_ict-certificate-at-bath-college-ugcPost-7283423312163049472-RUpd?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC7gT-gBncfXOLJC7qwRNbWsNQpXe_96DZs" target="_blank" rel="noopener">My Bath College certificates</a></p>
    `
  },

  game: {
    title: 'Vibe Coded 3D Christmas Game',
    icon: '🎄',
    body: `
      <div class="game-app cow-app">
        <header class="game-header">
          <div>
            <h1 class="game-title">Merry Moo-mas</h1>
            <p class="game-tagline">Vibe Coded 3D Christmas Game · Munch. Moo. Jingle.</p>
          </div>
          <div class="game-header-actions">
            <button type="button" id="game-sound-btn" class="game-chip" aria-pressed="true" title="Toggle sound">🔊 <span>Sound</span></button>
            <button type="button" id="game-pause-btn" class="game-chip" title="Pause (P)">⏸ <span>Pause</span></button>
          </div>
        </header>

        <div class="cow-bar" aria-hidden="true">
          <span class="cow-badge">🎅 Bella's Christmas Eve</span>
          <span class="cow-badge">🎁 Collect magical presents</span>
          <span class="cow-badge">🔔 Space to jingle-boost</span>
        </div>

        <div id="game-container" class="game-stage">
          <canvas id="game-canvas"></canvas>

          <div id="game-ui" class="game-hud">
            <div class="hud-item hud-score"><span class="hud-label">Score</span><strong id="game-score">0</strong></div>
            <div class="hud-item hud-best"><span class="hud-label">Best</span><strong id="game-best">0</strong></div>
            <div class="hud-item hud-combo" id="game-combo-box"><span class="hud-label">Combo</span><strong id="game-combo">x1</strong></div>
            <div class="hud-item hud-moo"><span class="hud-label">Jingle</span><strong id="game-moo">Ready</strong></div>
            <div class="hud-item hud-time"><span class="hud-label">Midnight</span><strong id="game-time">1:00</strong></div>
          </div>

          <div id="game-touch" class="game-touch">
            <div class="touch-pad" role="group" aria-label="Move Bella the cow">
              <button type="button" id="touch-up" class="touch-btn touch-up" aria-label="Walk forward">▲</button>
              <button type="button" id="touch-left" class="touch-btn touch-left" aria-label="Turn left">◀</button>
              <button type="button" id="touch-down" class="touch-btn touch-down" aria-label="Walk backward">▼</button>
              <button type="button" id="touch-right" class="touch-btn touch-right" aria-label="Turn right">▶</button>
            </div>
            <button type="button" id="touch-moo" class="touch-btn touch-moo" aria-label="Jingle boost">HO HO</button>
          </div>

          <div id="game-start" class="game-overlay">
            <span class="overlay-kicker">Christmas Eve at Moo Meadows</span>
            <h2>Ready for a Merry Moo-mas?</h2>
            <p>Help Bella the Christmas cow collect magical presents and golden gifts before midnight. Chain gifts to grow your combo and jingle-boost through the snow!</p>
            <div class="overlay-controls">
              <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> move</span>
              <span><kbd>Space</kbd> jingle boost</span>
              <span><kbd>P</kbd> pause</span>
            </div>
            <button id="start-game-btn" class="btn game-btn" type="button">🎄 Start Christmas Moo</button>
            <p class="overlay-note">Golden gifts are worth extra points. Jingle boost gives a burst of sleigh speed!</p>
          </div>

          <div id="game-paused" class="game-overlay" style="display:none;">
            <span class="overlay-kicker">Cocoa Break</span>
            <h2>Paused</h2>
            <p>The snow will wait. Bella is probably dreaming of candy canes.</p>
            <button id="resume-game-btn" class="btn game-btn" type="button">▶ Resume Sleighing</button>
          </div>

          <div id="game-over" class="game-overlay" style="display:none;">
            <span class="overlay-kicker">Midnight</span>
            <h2>Merry Moo-mas!</h2>
            <p class="final-line">Score <strong id="final-score">0</strong> · Best <strong id="final-best">0</strong></p>
            <p class="final-grass">Gifts collected: <strong id="final-grass">0</strong></p>
            <p class="final-combo">Top combo <strong id="final-combo">x1</strong></p>
            <button id="restart-btn" class="btn game-btn" type="button">↻ Play Again</button>
          </div>
        </div>
      </div>
    `
  },

  experience: {
    title: 'My Experience',
    icon: '💼',
    body: `
      <h1>Work &amp; Project Experience</h1>
      <p>Hands-on experience across full-stack Python development, plus real-world work history.</p>

      <h2>Backend Developer — Final Course Project</h2>
      <h3>IT-Academy · Gomel (Remote) · June 2026 – September 2026</h3>
      <p>Designed and built a full-stack web application as the capstone project of the Python Web Application Development course. The application provides user authentication, a RESTful API, and a PostgreSQL-backed data layer.</p>
      <ul>
        <li>Architected the application using Django and Django REST Framework, with clean separation between models, views, and serializers.</li>
        <li>Implemented JWT-based authentication for secure, stateless API access.</li>
        <li>Designed the database schema in PostgreSQL and managed all changes through Django migrations.</li>
        <li>Containerized the application with Docker and Docker Compose for consistent dev/prod environments.</li>
        <li>Wrote unit tests to validate business logic and protect against regressions.</li>
        <li>Documented the API with Swagger / OpenAPI for ease of integration and review.</li>
      </ul>
      <p><strong>Stack:</strong> Python, Django, DRF, PostgreSQL, Docker, JWT, Swagger</p>
      <p>
        <a class="btn" href="https://github.com/ToothedTomb/final_project" target="_blank" rel="noopener">View on GitHub</a>
      </p>

      <h2>Farm Worker</h2>
      <h3>Mokroe Farm — Brest Region, Belarus · Jan 2025 – Present</h3>
      <ul>
        <li>Provide daily care for young cattle, including feeding, health monitoring, and maintaining clean, hygienic housing.</li>
        <li>Work outdoors in all weather conditions, demonstrating physical stamina, reliability, and consistency.</li>
        <li>Follow strict animal welfare standards and coordinate with a small team to complete daily routines on schedule.</li>
      </ul>

      <h2>Kitchen Porter</h2>
      <h3>The Redan Inn — United Kingdom · Aug 2020 – Aug 2024</h3>
      <ul>
        <li>Maintained cleanliness and hygiene standards in a fast-paced commercial kitchen during peak service hours.</li>
        <li>Worked as part of a team to meet tight deadlines and keep service running smoothly.</li>
        <li>Balanced part-time work with full-time college studies, developing strong time management and resilience.</li>
      </ul>

      <h2>Professional Interests</h2>
      <p>Backend development, API design, cloud technologies, and building scalable web applications.</p>

      <h2>Summary</h2>
      <p>Junior Python Developer with hands-on experience building full-stack web applications using Django, Django REST Framework, and FastAPI. Recently completed the professional <strong>Python Web Application Development</strong> course at IT-Academy, where I designed and delivered a containerized REST API with JWT authentication, PostgreSQL, and automated testing. Comfortable across the backend stack — from data modelling and API design to Docker-based deployment and CI/CD. Seeking a junior backend or full-stack role where I can contribute to production code and continue growing under experienced engineers.</p>
    `
  },

  cv: {
    title: 'JonathanSteadmanCV.docx — LibreOffice Writer',
    icon: '📄',
    body: `
      <div class="cv-editor">
        <div class="cv-toolbar">
          <div class="tb-group">
            <select id="cv-style">
              <option value="p">Paragraph</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
          </div>
          <div class="tb-group">
            <button data-cmd="bold" title="Bold"><b>B</b></button>
            <button data-cmd="italic" title="Italic"><i>I</i></button>
            <button data-cmd="underline" title="Underline"><u>U</u></button>
          </div>
          <div class="tb-group">
            <button data-cmd="insertUnorderedList" title="Bullet list">• List</button>
            <button data-cmd="insertOrderedList" title="Numbered list">1. List</button>
          </div>
          <div class="tb-group">
            <button id="cv-print" title="Print / Export PDF">🖨️ Print</button>
          </div>
          <div class="tb-group" style="border:none;">
            <span style="font-size:11px;opacity:0.6;">A4 · 12pt · Click in the page to edit</span>
          </div>
        </div>
        <div class="cv-page-area">
          <div class="cv-page" id="cv-page" contenteditable="true" spellcheck="true">
            <div class="cv-page-header">
              <h1>Jonathan Ryan Steadman</h1>
              <div class="subtitle">Python Web Developer</div>
              <div class="contact">
                Brest, Belarus · +375 44 591 7586 · steadmanjon31@gmail.com<br>
                <a href="https://linkedin.com/in/jonathan-steadman-b4846a19b">linkedin.com/in/jonathan-steadman-b4846a19b</a>
                · <a href="https://github.com/ToothedTomb">github.com/ToothedTomb</a>
              </div>
            </div>

            <h2>Professional Summary</h2>
            <p>Junior Python Developer with hands-on experience building full-stack web applications using Django, Django REST Framework, and FastAPI. Recently completed the professional <b>Python Web Application Development</b> course at IT-Academy, where I designed and delivered a containerized REST API with JWT authentication, PostgreSQL, and automated testing. Comfortable across the backend stack — from data modelling and API design to Docker-based deployment and CI/CD. Seeking a junior backend or full-stack role where I can contribute to production code and continue growing under experienced engineers.</p>

            <h2>Technical Skills</h2>
            <ul>
              <li><b>Languages:</b> Python</li>
              <li><b>Frameworks:</b> Django, Django REST Framework, FastAPI</li>
              <li><b>Databases:</b> PostgreSQL, SQL, Django ORM, migrations</li>
              <li><b>Tools &amp; DevOps:</b> Git, Docker, Docker Compose, GitHub Actions (CI/CD), Celery, Postman</li>
              <li><b>Concepts:</b> RESTful API design, JWT authentication, OOP, asyncio, threading, multiprocessing, unit testing</li>
              <li><b>Documentation:</b> Swagger / OpenAPI</li>
            </ul>

            <h2>Project Experience</h2>
            <h3>Backend Developer — Final Course Project</h3>
            <div class="meta">IT-Academy, Gomel (Remote) · June 2026 – September 2026</div>
            <p>Designed and built a full-stack web application as the capstone project of the Python Web Application Development course. The application provides user authentication, a RESTful API, and a PostgreSQL-backed data layer.</p>
            <ul>
              <li>Architected the application using Django and Django REST Framework, with a clean separation between models, views, and serializers.</li>
              <li>Implemented JWT-based authentication for secure, stateless API access.</li>
              <li>Designed the database schema in PostgreSQL and managed all changes through Django migrations.</li>
              <li>Containerized the application with Docker and Docker Compose to guarantee consistent development and deployment environments.</li>
              <li>Wrote unit tests to validate business logic and protect against regressions.</li>
              <li>Documented the API with Swagger / OpenAPI for ease of integration and review.</li>
            </ul>
            <p><b>Stack:</b> Python, Django, DRF, PostgreSQL, Docker, JWT, Swagger<br>
            <b>Repository:</b> <a href="https://github.com/ToothedTomb/final_project">github.com/ToothedTomb/final_project</a></p>

            <h2>Work Experience</h2>
            <h3>Farm Worker</h3>
            <div class="meta">Mokroe Farm — Brest Region, Belarus · January 2025 – Present</div>
            <ul>
              <li>Provide daily care for young cattle, including feeding, health monitoring, and maintaining clean, hygienic housing.</li>
              <li>Work outdoors in all weather conditions, demonstrating physical stamina, reliability, and consistency.</li>
              <li>Follow strict animal welfare standards and coordinate with a small team to complete daily routines on schedule.</li>
            </ul>
            <h3>Kitchen Porter</h3>
            <div class="meta">The Redan Inn — United Kingdom · August 2020 – August 2024</div>
            <ul>
              <li>Maintained cleanliness and hygiene standards in a fast-paced commercial kitchen during peak service hours.</li>
              <li>Worked as part of a team to meet tight deadlines and keep service running smoothly.</li>
              <li>Balanced part-time work with full-time college studies, developing strong time management and resilience.</li>
            </ul>

            <h2>Education</h2>
            <h3>Educational Center for Programming and High Tech (IT-Academy)</h3>
            <div class="meta">Gomel, Belarus (Remote) · June 2026 – September 2026</div>
            <p><b>Course: Python Web Application Development</b> — a comprehensive professional course covering Python Core, OOP, Django, DRF, database design (SQL, ORM, migrations), Docker, CI/CD, asynchronous and parallel programming, FastAPI, WebSockets, and cloud services. The course culminated in a project-based capstone delivered as a production-style Django application.</p>
            <h3>Bath College</h3>
            <div class="meta">Bath, United Kingdom · August 2023 – August 2024</div>
            <p><b>Pearson BTEC Level 3 National Extended Diploma in Information Technology</b><br>
            Grade: <b>Triple Distinction (DDD)</b> — highest achievable grade.<br>
            IT Student of the Year Award.</p>

            <h2>Languages</h2>
            <ul>
              <li><b>English:</b> Native</li>
              <li><b>Russian:</b> Basic</li>
            </ul>

            <h2>Professional Interests</h2>
            <p>Backend development, API design, cloud technologies, and building scalable web applications.</p>
          </div>
        </div>
      </div>
    `
  },

  terminal: {
    title: 'Terminal',
    icon: '💻',
    body: `
      <div class="terminal" id="terminal">
        <div class="terminal-bar">
          <span class="terminal-bar-title"><span class="terminal-bar-icon">&gt;_</span> jonathan@jonathan-os: <span id="terminal-bar-path">~</span></span>
          <span class="terminal-bar-hint">bash 5.2.26</span>
        </div>
        <div class="terminal-output" id="terminal-output" role="log" aria-live="polite" aria-label="Terminal output"></div>
        <div class="terminal-input-line">
          <span class="terminal-prompt" aria-hidden="true"><span class="term-user">jonathan</span><span class="term-dim">@</span><span class="term-host">jonathan-os</span><span class="term-dim">:</span><span class="term-path" id="terminal-path">~</span><span class="term-dim">$</span></span>
          <input class="terminal-input" id="terminal-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Terminal command input">
        </div>
      </div>
    `
  },

  settings: {
    title: 'Settings',
    icon: '⚙️',
    body: `
      <h1>Settings</h1>
      <p class="settings-intro">Make Jonathan OS feel like home. Everything here is saved automatically in this browser.</p>

      <div class="settings-group">
        <h3>🎨 Theme</h3>
        <p class="settings-note">Pick an Aero glass colour. Themes restyle the window frames, taskbar, Start menu and highlights.</p>
        <div class="theme-grid" id="theme-grid" role="group" aria-label="Choose a theme"></div>
      </div>

      <div class="settings-group">
        <h3>🖼️ Wallpaper</h3>
        <p class="settings-note">Pick a preset, choose a custom colour, or upload your own image.</p>
        <div class="swatch-grid" id="wallpaper-grid"></div>
        <div class="settings-row">
          <span>Custom colour</span>
          <input type="color" id="wallpaper-color" class="settings-color" value="#1a1030" title="Choose a wallpaper colour">
        </div>
        <div class="settings-row">
          <span>Your own image</span>
          <label class="settings-file" for="wallpaper-upload">📁 Choose image<input type="file" id="wallpaper-upload" accept="image/*"></label>
        </div>
        <div class="settings-actions">
          <button type="button" class="btn btn-secondary" id="wallpaper-reset">Reset wallpaper</button>
        </div>
      </div>

      <div class="settings-group">
        <h3>🖱️ Cursor</h3>
        <p class="settings-note">Swap the pointer style and size, or turn on a neon cursor trail.</p>
        <div class="cursor-grid" id="cursor-grid"></div>
        <div class="settings-row">
          <label for="cursor-size">Cursor size</label>
          <select id="cursor-size" class="settings-select">
            <option value="24">Normal</option>
            <option value="32">Large</option>
            <option value="40">Extra large</option>
          </select>
        </div>
        <label class="settings-toggle" for="cursor-trail">
          <input type="checkbox" id="cursor-trail">
          <span>Neon cursor trail</span>
        </label>
        <div class="settings-actions">
          <button type="button" class="btn btn-secondary" id="cursor-reset">Reset cursor</button>
        </div>
      </div>

      <div class="settings-group">
        <h3>🧭 Taskbar</h3>
        <p class="settings-note">Move the taskbar to any edge of the screen, just like a Linux panel.</p>
        <div class="taskbar-position-grid" id="taskbar-position-grid" role="group" aria-label="Taskbar position">
          <button type="button" class="taskbar-position" data-taskbar-position="top" aria-pressed="false">
            <span class="taskbar-position-preview preview-top" aria-hidden="true"></span>
            <span>Top</span>
          </button>
          <button type="button" class="taskbar-position" data-taskbar-position="bottom" aria-pressed="false">
            <span class="taskbar-position-preview preview-bottom" aria-hidden="true"></span>
            <span>Bottom</span>
          </button>
          <button type="button" class="taskbar-position" data-taskbar-position="left" aria-pressed="false">
            <span class="taskbar-position-preview preview-left" aria-hidden="true"></span>
            <span>Left</span>
          </button>
          <button type="button" class="taskbar-position" data-taskbar-position="right" aria-pressed="false">
            <span class="taskbar-position-preview preview-right" aria-hidden="true"></span>
            <span>Right</span>
          </button>
        </div>
      </div>

      <div class="settings-group">
        <h3>⚡ Startup</h3>
        <p class="settings-note">Jonathan OS takes 20 seconds to boot. You can skip it at any time with Esc or by clicking the screen.</p>
        <div class="settings-actions">
          <button type="button" class="btn" id="replay-boot">Replay boot animation</button>
        </div>
      </div>

      <div class="settings-status" id="settings-status" aria-live="polite"></div>
    `
  }
};

/* ---------- Window manager ---------- */
const layer = document.getElementById('window-layer');
const taskbarApps = document.getElementById('taskbar-apps');
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');
const clockEl = document.getElementById('taskbar-clock');

let zTop = 100;
let winCount = 0;
const openWindows = new Map(); // appId -> { el, taskBtn, minimized, maximized }
let gameLoopId = null;
let activeGame = null;
let gameLoadToken = 0;

function focusWindow(win) {
  win.style.zIndex = ++zTop;
  openWindows.forEach((info) => {
    info.taskBtn.classList.toggle('focused', info.el === win && !info.minimized);
  });
}

function focusTerminalInput(win) {
  if (!win || win.dataset.appId !== 'terminal') return;
  const input = win.querySelector('#terminal-input');
  if (input) input.focus();
}

function openApp(appId) {
  if (openWindows.has(appId)) {
    const info = openWindows.get(appId);
    if (info.minimized) {
      info.el.classList.remove('minimized');
      info.minimized = false;
    }
    focusWindow(info.el);
    focusTerminalInput(info.el);
    closeStartMenu();
    return;
  }

  const app = APPS[appId];
  if (!app) return;

  const win = document.createElement('div');
  win.className = 'window';
  win.dataset.appId = appId;

  const offset = (winCount++ % 6) * 28;
  const layerWidth = layer.clientWidth || window.innerWidth;
  const layerHeight = layer.clientHeight || window.innerHeight;
  win.style.left = Math.max(12, Math.min(140 + offset, layerWidth - 340)) + 'px';
  win.style.top  = Math.max(12, Math.min(80 + offset, layerHeight - 240)) + 'px';

  if (appId === 'education') {
    win.style.width = '900px';
    win.style.height = '700px';
  }

  if (appId === 'game') {
    win.style.width = '800px';
    win.style.height = '650px';
  }

  if (appId === 'experience') {
    win.style.width = '820px';
    win.style.height = '680px';
  }

  if (appId === 'cv') {
    win.style.width = '960px';
    win.style.height = '720px';
  }

  if (appId === 'terminal') {
    win.style.width = '840px';
    win.style.height = '560px';
  }

  win.innerHTML = `
    <div class="window-bar">
      <span class="window-title">${app.icon} ${app.title}</span>
      <div class="window-controls">
        <button class="minimize" title="Minimize">—</button>
        <button class="maximize" title="Maximize" aria-label="Maximize window">□</button>
        <button class="close" title="Close">✕</button>
      </div>
    </div>
    <div class="window-body">${app.body}</div>
  `;

  layer.appendChild(win);

  const taskBtn = document.createElement('div');
  taskBtn.className = 'taskbar-app';
  taskBtn.title = app.title;
  const taskIcon = document.createElement('span');
  taskIcon.className = 'taskbar-app-icon';
  taskIcon.textContent = app.icon;
  const taskLabel = document.createElement('span');
  taskLabel.className = 'taskbar-app-label';
  taskLabel.textContent = app.title;
  taskBtn.append(taskIcon, taskLabel);
  taskbarApps.appendChild(taskBtn);

  const info = { el: win, taskBtn, minimized: false, maximized: false };
  openWindows.set(appId, info);

  // Arcade mode is best played full-screen on phones/tablets.
  if (appId === 'game' && window.matchMedia &&
      window.matchMedia('(max-width: 768px)').matches) {
    setWindowMaximized(info, true);
  }

  focusWindow(win);

  win.querySelector('.close').addEventListener('click', () => closeApp(appId));
  win.querySelector('.minimize').addEventListener('click', () => toggleMinimize(appId));
  win.querySelector('.maximize').addEventListener('click', () => toggleMaximize(appId));
  win.querySelector('.window-bar').addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    toggleMaximize(appId);
  });

  taskBtn.addEventListener('click', () => {
    const inf = openWindows.get(appId);
    if (!inf) return;
    if (inf.minimized) {
      inf.el.classList.remove('minimized');
      inf.minimized = false;
      focusWindow(inf.el);
      focusTerminalInput(inf.el);
    } else if (Number(inf.el.style.zIndex) === zTop) {
      toggleMinimize(appId);
    } else {
      focusWindow(inf.el);
      focusTerminalInput(inf.el);
    }
  });

  win.addEventListener('mousedown', () => focusWindow(win));

  makeWindowDraggable(win);

  // Initialize specific apps
  if (appId === 'game') {
    initGame();
  }
  if (appId === 'cv') {
    initCVEditor();
  }
  if (appId === 'settings') {
    initSettings();
  }
  if (appId === 'terminal') {
    initTerminal();
  }

  closeStartMenu();
}

function closeApp(appId) {
  const info = openWindows.get(appId);
  if (!info) return;

  // Tear down the game loop, listeners and WebGL context if closing the game.
  if (appId === 'game') stopGame();

  info.el.remove();
  info.taskBtn.remove();
  openWindows.delete(appId);
}

function toggleMinimize(appId) {
  const info = openWindows.get(appId);
  if (!info) return;
  info.minimized = !info.minimized;
  info.el.classList.toggle('minimized', info.minimized);
  if (!info.minimized) {
    focusWindow(info.el);
    focusTerminalInput(info.el);
  } else {
    info.taskBtn.classList.remove('focused');
    if (appId === 'game' && activeGame && activeGame.pause) activeGame.pause();
  }
}

function setWindowMaximized(info, maximized) {
  info.maximized = maximized;
  info.el.classList.toggle('maximized', maximized);

  const button = info.el.querySelector('.maximize');
  if (button) {
    button.textContent = maximized ? '❐' : '□';
    button.title = maximized ? 'Restore' : 'Maximize';
    button.setAttribute('aria-label', maximized ? 'Restore window' : 'Maximize window');
  }
}

function toggleMaximize(appId) {
  const info = openWindows.get(appId);
  if (!info) return;

  setWindowMaximized(info, !info.maximized);

  focusWindow(info.el);
  focusTerminalInput(info.el);
}

/* ---------- Show desktop (Aero peek button) ---------- */
let desktopMinimizedIds = [];
function toggleShowDesktop() {
  const infos = Array.from(openWindows.entries());
  if (!infos.length) return;

  const allMinimized = infos.every(([, info]) => info.minimized);
  if (allMinimized) {
    const restore = desktopMinimizedIds.length
      ? desktopMinimizedIds
      : infos.map(([id]) => id);
    restore.forEach((id) => {
      const info = openWindows.get(id);
      if (!info || !info.minimized) return;
      info.el.classList.remove('minimized');
      info.minimized = false;
      info.el.style.zIndex = ++zTop;
    });
    const lastId = restore[restore.length - 1];
    const lastInfo = lastId ? openWindows.get(lastId) : null;
    if (lastInfo) {
      focusWindow(lastInfo.el);
      focusTerminalInput(lastInfo.el);
    }
    desktopMinimizedIds = [];
    return;
  }

  desktopMinimizedIds = [];
  infos.forEach(([id, info]) => {
    if (info.minimized) return;
    desktopMinimizedIds.push(id);
    info.minimized = true;
    info.el.classList.add('minimized');
    info.taskBtn.classList.remove('focused');
    if (id === 'game' && activeGame && activeGame.pause) activeGame.pause();
  });
}


/* ---------- Drag support (Windows) ---------- */
function makeWindowDraggable(win) {
  const bar = win.querySelector('.window-bar');
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  const startDrag = (clientX, clientY) => {
    if (win.classList.contains('maximized')) return;
    dragging = true;
    startX = clientX;
    startY = clientY;
    startLeft = win.offsetLeft;
    startTop = win.offsetTop;
    focusWindow(win);
  };

  const doDrag = (clientX, clientY) => {
    if (!dragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    let newLeft = startLeft + dx;
    let newTop  = startTop  + dy;
    const maxLeft = layer.clientWidth - 100;
    const maxTop  = layer.clientHeight - 100;
    newLeft = Math.max(-win.offsetWidth + 100, Math.min(newLeft, maxLeft));
    newTop  = Math.max(0, Math.min(newTop, maxTop));
    win.style.left = newLeft + 'px';
    win.style.top  = newTop  + 'px';
  };

  // Mouse events
  bar.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    startDrag(e.clientX, e.clientY);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => doDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', () => { dragging = false; });

  // Touch events
  bar.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    const touch = e.touches[0];
    doDrag(touch.clientX, touch.clientY);
    e.preventDefault(); // Prevent scrolling while dragging
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });
}

/* ---------- Taskbar layout helpers ---------- */
function getTaskbarInsets() {
  const position = document.body.dataset.taskbarPosition || 'bottom';
  if (position === 'top') return { top: 40, bottom: 0, left: 0, right: 0 };
  if (position === 'left') return { top: 0, bottom: 0, left: 58, right: 0 };
  if (position === 'right') return { top: 0, bottom: 0, left: 0, right: 58 };
  return { top: 0, bottom: 40, left: 0, right: 0 };
}

function layoutDesktopIcons() {
  const icons = Array.from(document.querySelectorAll('.desktop-icon'));
  if (!icons.length) return;

  const insets = getTaskbarInsets();
  const iconStep = 104;
  const columnWidth = 100;
  const padding = 20;
  const availableHeight = window.innerHeight - insets.top - insets.bottom - padding * 2;
  const iconRows = Math.max(3, Math.floor(availableHeight / iconStep));
  const startLeft = insets.left + padding;
  const startTop = insets.top + padding;

  icons.forEach((el, index) => {
    el.style.top = (startTop + (index % iconRows) * iconStep) + 'px';
    el.style.left = (startLeft + Math.floor(index / iconRows) * columnWidth) + 'px';
  });
}

/* ---------- Drag support (Desktop Icons) ---------- */
function makeIconDraggable(icon) {
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  const startDrag = (clientX, clientY) => {
    dragging = true;
    startX = clientX;
    startY = clientY;
    startLeft = icon.offsetLeft;
    startTop = icon.offsetTop;
  };

  const doDrag = (clientX, clientY) => {
    if (!dragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    let newLeft = startLeft + dx;
    let newTop  = startTop  + dy;
    const insets = getTaskbarInsets();
    newLeft = Math.max(insets.left, Math.min(newLeft, window.innerWidth - insets.right - 100));
    newTop  = Math.max(insets.top, Math.min(newTop, window.innerHeight - insets.bottom - 100));
    icon.style.left = newLeft + 'px';
    icon.style.top  = newTop  + 'px';
  };

  // Mouse events
  icon.addEventListener('mousedown', (e) => {
    startDrag(e.clientX, e.clientY);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => doDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', () => { dragging = false; });

  // Touch events
  icon.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    const touch = e.touches[0];
    doDrag(touch.clientX, touch.clientY);
    e.preventDefault(); // Prevent page scrolling while dragging an icon
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });
}
/* ---------- Start menu ---------- */
function toggleStartMenu() {
  startMenu.classList.toggle('hidden');
}
function closeStartMenu() {
  startMenu.classList.add('hidden');
  const search = document.getElementById('start-search-input');
  if (search && search.value) {
    search.value = '';
    startMenu.querySelectorAll('.start-item.search-hidden').forEach((item) => {
      item.classList.remove('search-hidden');
    });
  }
}
startBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleStartMenu();
});
document.addEventListener('click', (e) => {
  if (!startMenu.classList.contains('hidden') &&
      !startMenu.contains(e.target) &&
      e.target !== startBtn) {
    closeStartMenu();
  }
});

/* ---------- Clock ---------- */
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
  clockEl.innerHTML = `<div class="clock-time">${time}</div><div class="clock-date">${date}</div>`;
}
setInterval(updateClock, 1000);
updateClock();

clockEl.title = 'Open clock and calendar';
clockEl.addEventListener('click', toggleClockWidget);

/* ---------- Launch Triggers ---------- */
function launchFromTrigger(el) {
  const app = el.dataset.app;
  const url = el.dataset.url;
  if (app) { openApp(app); return; }
  if (url) { window.open(url, '_blank', 'noopener'); return; }
}

/* ---------- CV editor helpers ---------- */
function initCVEditor() {
  const page = document.getElementById('cv-page');
  if (!page) return;

  // Toolbar commands
  document.querySelectorAll('.cv-toolbar button[data-cmd]').forEach(btn => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      document.execCommand(btn.dataset.cmd, false, null);
      page.focus();
    });
  });

  // Block-style select
  const styleSelect = document.getElementById('cv-style');
  if (styleSelect) {
    styleSelect.addEventListener('change', () => {
      document.execCommand('formatBlock', false, styleSelect.value);
      page.focus();
    });
  }

  // Print button
  const printBtn = document.getElementById('cv-print');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      const printWin = window.open('', '_blank');
      if (!printWin) return;
      printWin.document.write(`
        <html><head><title>Jonathan Steadman — CV</title>
        <style>
          body { margin: 0; background: #fff; }
          .cv-page { width: 794px; padding: 72px; font-family: 'Liberation Serif','Times New Roman',serif; font-size: 12pt; line-height: 1.35; color: #1a1a1a; margin: 0 auto; }
          .cv-page h1 { font-family: Arial, sans-serif; font-size: 22pt; }
          .cv-page h2 { font-family: Arial, sans-serif; font-size: 14pt; border-bottom: 1px solid #999; padding-bottom: 2pt; }
          .cv-page h3 { font-family: Arial, sans-serif; font-size: 12pt; }
          .cv-page .meta { color: #555; font-style: italic; }
          .cv-page-header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 10pt; }
          .cv-page a { color: #1a4b8c; }
          @media print { .cv-page { width: auto; padding: 0.75in; } }
        </style></head><body>
          ${page.outerHTML}
        </body></html>
      `);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => { printWin.print(); }, 300);
    });
  }
}

/* ==========================================================
   Settings, wallpapers & cursors
   ========================================================== */
const SETTINGS_KEY = 'jonathanOS.settings.v1';
const TASKBAR_POSITIONS = ['bottom', 'top', 'left', 'right'];
const DEFAULT_WALLPAPER_PREVIEW = 'radial-gradient(ellipse 65% 50% at 50% 58%, rgba(196,241,255,0.9) 0%, rgba(88,186,250,0.55) 34%, rgba(20,124,220,0) 68%), radial-gradient(ellipse 55% 42% at 14% 16%, rgba(16,104,206,0.9) 0%, rgba(10,74,161,0) 70%), radial-gradient(ellipse 55% 50% at 88% 82%, rgba(9,62,142,0.92) 0%, rgba(10,74,161,0) 70%), linear-gradient(155deg, #073b82 0%, #0b63bd 34%, #32a6ec 54%, #0c58ae 76%, #062a62 100%)';

const THEMES = [
  { id: 'aero-blue', name: 'Aero Blue' },
  { id: 'aero-rose', name: 'Aero Rose' },
  { id: 'aero-violet', name: 'Aero Violet' },
  { id: 'aero-emerald', name: 'Aero Emerald' },
  { id: 'aero-crimson', name: 'Aero Crimson' },
  { id: 'aero-amber', name: 'Aero Amber' },
  { id: 'aero-teal', name: 'Aero Teal' },
  { id: 'aero-graphite', name: 'Aero Graphite' }
];
const THEME_IDS = THEMES.map((theme) => theme.id);
const DEFAULT_THEME = 'aero-blue';

const WALLPAPERS = [
  {
    id: 'harmony',
    name: 'Harmony',
    css: ''
  },
  {
    id: 'aurora',
    name: 'Aurora',
    css: 'radial-gradient(circle at 25% 30%, #2a163b 0%, transparent 55%), radial-gradient(circle at 75% 70%, #10223a 0%, transparent 50%), linear-gradient(160deg, #0d0a15 0%, #05040a 100%)'
  },
  {
    id: 'nebula',
    name: 'Nebula',
    css: 'radial-gradient(circle at 18% 22%, #ff4fa3 0%, transparent 42%), radial-gradient(circle at 82% 28%, #6a5cff 0%, transparent 46%), radial-gradient(circle at 50% 92%, #00d4c8 0%, transparent 44%), linear-gradient(160deg, #12082a 0%, #04030b 100%)'
  },
  {
    id: 'ocean',
    name: 'Ocean',
    css: 'radial-gradient(circle at 20% 15%, #0e4d92 0%, transparent 50%), radial-gradient(circle at 80% 80%, #00a8b5 0%, transparent 50%), linear-gradient(160deg, #04121f 0%, #01060c 100%)'
  },
  {
    id: 'sunset',
    name: 'Sunset',
    css: 'radial-gradient(circle at 22% 75%, #ff6b6b 0%, transparent 48%), radial-gradient(circle at 78% 22%, #ffb35c 0%, transparent 46%), radial-gradient(circle at 60% 60%, #8f3f8f 0%, transparent 55%), linear-gradient(160deg, #1b0a18 0%, #07030a 100%)'
  },
  {
    id: 'emerald',
    name: 'Emerald',
    css: 'radial-gradient(circle at 25% 20%, #1a6b4e 0%, transparent 52%), radial-gradient(circle at 78% 75%, #0f4c5c 0%, transparent 52%), linear-gradient(160deg, #04120d 0%, #020604 100%)'
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    css: 'repeating-linear-gradient(0deg, transparent 0 38px, rgba(255,110,199,0.08) 38px 39px), repeating-linear-gradient(90deg, transparent 0 38px, rgba(110,243,255,0.07) 38px 39px), radial-gradient(circle at 50% 115%, #ff4fa3 0%, transparent 55%), linear-gradient(160deg, #1a0b28 0%, #07030f 100%)'
  },
  {
    id: 'carbon',
    name: 'Carbon',
    css: 'radial-gradient(circle at 30% 20%, #2c2c36 0%, transparent 60%), linear-gradient(160deg, #111116 0%, #050506 100%)'
  },
  {
    id: 'mint',
    name: 'Mint',
    css: 'radial-gradient(circle at 25% 25%, #0f5947 0%, transparent 55%), radial-gradient(circle at 80% 70%, #1c3d35 0%, transparent 55%), linear-gradient(160deg, #06130f 0%, #020605 100%)'
  },
  {
    id: 'aero',
    name: 'Aero',
    css: 'radial-gradient(ellipse 70% 55% at 50% 62%, rgba(190,240,255,0.9) 0%, rgba(74,174,250,0.5) 36%, transparent 68%), radial-gradient(circle at 18% 22%, #0c5cc0 0%, transparent 58%), linear-gradient(150deg, #042a63 0%, #0a57ae 42%, #2b95e8 64%, #062b63 100%)'
  },
  {
    id: 'reflection',
    name: 'Reflection',
    css: 'radial-gradient(ellipse 80% 45% at 50% 78%, rgba(74,196,235,0.55) 0%, transparent 65%), linear-gradient(180deg, #031c3c 0%, #083b6e 58%, #0a4d86 100%)'
  }
];

const CURSOR_THEMES = {
  default: null,
  neon:   { accent: '#59f2ff', fill: '#071016' },
  mint:   { accent: '#6ef3c0', fill: '#061410' },
  amber:  { accent: '#ffc857', fill: '#1a1204' },
  sunset: { accent: '#ff7a9c', fill: '#1a0710' },
  pixel:  { accent: '#c8a2ff', fill: '#c8a2ff', sharp: true }
};

const CURSOR_OPTIONS = [
  ['default', 'Default'],
  ['neon', 'Neon'],
  ['mint', 'Mint'],
  ['amber', 'Amber'],
  ['sunset', 'Sunset'],
  ['pixel', 'Pixel']
];

function loadSettings() {
  let parsed = null;
  try {
    parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
  } catch (err) {
    parsed = null;
  }

  const saved = parsed && typeof parsed === 'object' ? parsed : {};
  const wallpaper = saved.wallpaper && typeof saved.wallpaper === 'object' ? saved.wallpaper : {};
  const cursor = saved.cursor && typeof saved.cursor === 'object' ? saved.cursor : {};
  const taskbar = saved.taskbar && typeof saved.taskbar === 'object' ? saved.taskbar : {};

  const wallpaperType = ['preset', 'color', 'image'].includes(wallpaper.type) ? wallpaper.type : 'preset';
  const theme = typeof saved.theme === 'string' && THEME_IDS.includes(saved.theme) ? saved.theme : DEFAULT_THEME;
  const cursorSize = Number(cursor.size);
  const cursorStyle = typeof cursor.style === 'string' &&
    Object.prototype.hasOwnProperty.call(CURSOR_THEMES, cursor.style) ? cursor.style : 'default';
  const taskbarPosition = TASKBAR_POSITIONS.includes(taskbar.position) ? taskbar.position : 'bottom';

  return {
    theme,
    wallpaper: {
      type: wallpaperType,
      id: typeof wallpaper.id === 'string' ? wallpaper.id : 'harmony',
      color: /^#[0-9a-f]{6}$/i.test(wallpaper.color) ? wallpaper.color : '#1a1030',
      src: typeof wallpaper.src === 'string' ? wallpaper.src : ''
    },
    cursor: {
      style: cursorStyle,
      size: [24, 32, 40].includes(cursorSize) ? cursorSize : 24,
      trail: !!cursor.trail
    },
    taskbar: {
      position: taskbarPosition
    }
  };
}

let osSettings = loadSettings();

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(osSettings));
    return true;
  } catch (err) {
    console.warn('Jonathan OS: settings could not be saved.', err);
    return false;
  }
}

function getWallpaperPreset(id) {
  return WALLPAPERS.find((wallpaper) => wallpaper.id === id) || WALLPAPERS[0];
}

function wallpaperCssValue(wallpaper) {
  if (wallpaper.type === 'preset') {
    return getWallpaperPreset(wallpaper.id).css || '';
  }
  if (wallpaper.type === 'color') {
    return `linear-gradient(160deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.58) 100%), ${wallpaper.color}`;
  }
  if (wallpaper.type === 'image' && wallpaper.src) {
    return `url("${wallpaper.src}")`;
  }
  return '';
}

function applyThemeSettings() {
  const theme = THEME_IDS.includes(osSettings.theme) ? osSettings.theme : DEFAULT_THEME;
  document.documentElement.dataset.theme = theme;
}

function applyTaskbarSettings() {
  document.body.dataset.taskbarPosition = osSettings.taskbar.position;
}

function applyWallpaperSettings() {
  const desktop = document.querySelector('.desktop');
  if (!desktop) return;

  const css = wallpaperCssValue(osSettings.wallpaper);
  if (css) {
    desktop.style.setProperty('--custom-bg', css);
    desktop.classList.add('custom-bg');
  } else {
    desktop.style.removeProperty('--custom-bg');
    desktop.classList.remove('custom-bg');
  }
}

function buildCursorArrow(theme, size) {
  const glow = theme.sharp ? '' : '<defs><filter id="cglow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="' + theme.accent + '" flood-opacity="0.9"/></filter></defs>';
  const filter = theme.sharp ? '' : ' filter="url(#cglow)"';
  const strokeWidth = theme.sharp ? 2 : 1.7;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"${theme.sharp ? ' shape-rendering="crispEdges"' : ''}>${glow}<path d="M5 2.5 L5 25.5 L10.7 20.2 L15 29.6 L19.1 27.7 L14.9 18.4 L24.6 18.4 Z" fill="${theme.fill}" stroke="${theme.accent}" stroke-width="${strokeWidth}" stroke-linejoin="round"${filter}/></svg>`;
}

function buildCursorPointer(theme, size) {
  if (theme.sharp) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges"><rect x="7" y="7" width="18" height="18" fill="none" stroke="${theme.accent}" stroke-width="2.6"/><rect x="14" y="14" width="4" height="4" fill="${theme.accent}"/></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><defs><filter id="cglow" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="${theme.accent}" flood-opacity="0.9"/></filter></defs><circle cx="16" cy="16" r="9.3" fill="rgba(4,10,14,0.25)" stroke="${theme.accent}" stroke-width="2.2" filter="url(#cglow)"/><circle cx="16" cy="16" r="2.3" fill="${theme.accent}"/></svg>`;
}

function svgToCursorUrl(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function buildCursorStyleCss(styleId, size) {
  const theme = CURSOR_THEMES[styleId];
  if (!theme) return '';

  const arrowUrl = svgToCursorUrl(buildCursorArrow(theme, size));
  const ringUrl = svgToCursorUrl(buildCursorPointer(theme, size));
  const hotspotX = Math.round(5 * size / 32);
  const hotspotY = Math.round(2.5 * size / 32);
  const center = Math.round(size / 2);

  return `
    html, body, body * { cursor: ${arrowUrl} ${hotspotX} ${hotspotY}, auto !important; }
    a, a *, button, button *, [role="button"], label, select,
    .desktop-icon, .desktop-icon *, .start-item, .taskbar-app, .swatch,
    .wallpaper-option, .cursor-option, .theme-option, .taskbar-position, .settings-file,
    .start-replay, #show-desktop, .boot-screen, .boot-skip,
    input[type="range"], input[type="color"], input[type="file"],
    input[type="checkbox"] { cursor: ${ringUrl} ${center} ${center}, pointer !important; }
    input[type="text"], input[type="search"], input[type="email"], input[type="url"],
    input[type="password"], textarea, [contenteditable="true"], [contenteditable="true"] * {
      cursor: text !important;
    }
  `;
}

let trailListenerAttached = false;
let trailLastSpawn = 0;

function handleCursorTrail(event) {
  const now = performance.now();
  if (now - trailLastSpawn < 22) return;
  trailLastSpawn = now;

  const dot = document.createElement('div');
  dot.className = 'cursor-trail-dot';
  dot.style.left = event.clientX + 'px';
  dot.style.top = event.clientY + 'px';
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 700);
}

function applyCursorTrail(enabled) {
  if (enabled && !trailListenerAttached) {
    window.addEventListener('pointermove', handleCursorTrail, { passive: true });
    trailListenerAttached = true;
  } else if (!enabled && trailListenerAttached) {
    window.removeEventListener('pointermove', handleCursorTrail);
    trailListenerAttached = false;
  }
  document.body.classList.toggle('cursor-trail-on', !!enabled);
}

function applyCursorSettings() {
  const styleId = osSettings.cursor.style;
  const size = osSettings.cursor.size;
  const css = buildCursorStyleCss(styleId, size);
  let styleEl = document.getElementById('os-cursor-style');

  if (!css) {
    if (styleEl) styleEl.textContent = '';
  } else {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'os-cursor-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = css;
  }

  const theme = CURSOR_THEMES[styleId];
  document.documentElement.style.setProperty('--trail-color', theme ? theme.accent : '#8ef7ff');
  applyCursorTrail(osSettings.cursor.trail);
}

let settingsStatusTimer = null;

function showSettingsStatus(message, isError) {
  const statusEl = document.getElementById('settings-status');
  if (!statusEl) return;
  clearTimeout(settingsStatusTimer);
  statusEl.textContent = message;
  statusEl.classList.toggle('error', !!isError);
  settingsStatusTimer = setTimeout(() => { statusEl.textContent = ''; }, 3200);
}

function processWallpaperFile(file, done) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    done(null, 'Please choose an image file.');
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => done(null, 'That image could not be read.');
  reader.onload = () => {
    const img = new Image();
    img.onerror = () => done(null, 'That image could not be loaded.');
    img.onload = () => {
      const maxSize = 1920;
      const needsResize = img.width > maxSize || img.height > maxSize || file.size > 750 * 1024;
      if (!needsResize) {
        done(reader.result, null);
        return;
      }

      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        done(null, 'That image could not be processed.');
        return;
      }

      try {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        done(canvas.toDataURL('image/jpeg', 0.85), null);
      } catch (err) {
        done(null, 'That image could not be processed.');
      }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function initSettings() {
  const themeGrid = document.getElementById('theme-grid');
  const wallpaperGrid = document.getElementById('wallpaper-grid');
  const cursorGrid = document.getElementById('cursor-grid');
  const colorInput = document.getElementById('wallpaper-color');
  const uploadInput = document.getElementById('wallpaper-upload');
  const sizeSelect = document.getElementById('cursor-size');
  const trailToggle = document.getElementById('cursor-trail');
  const taskbarGrid = document.getElementById('taskbar-position-grid');
  if (!wallpaperGrid || !cursorGrid) return;

  clearTimeout(settingsStatusTimer);

  const refreshThemeUI = () => {
    if (!themeGrid) return;
    themeGrid.querySelectorAll('.theme-option').forEach((button) => {
      const active = button.dataset.theme === osSettings.theme;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  const refreshWallpaperUI = () => {
    const activeId = osSettings.wallpaper.type === 'preset' ? osSettings.wallpaper.id : null;
    wallpaperGrid.querySelectorAll('.wallpaper-option').forEach((button) => {
      const active = button.dataset.wallpaper === activeId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      const swatch = button.querySelector('.swatch');
      if (swatch) swatch.classList.toggle('active', active);
    });
  };

  const refreshCursorUI = () => {
    cursorGrid.querySelectorAll('.cursor-option').forEach((button) => {
      const active = button.dataset.cursor === osSettings.cursor.style;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (sizeSelect) sizeSelect.value = String(osSettings.cursor.size);
    if (trailToggle) trailToggle.checked = !!osSettings.cursor.trail;
  };

  const refreshTaskbarUI = () => {
    if (!taskbarGrid) return;
    taskbarGrid.querySelectorAll('.taskbar-position').forEach((button) => {
      const active = button.dataset.taskbarPosition === osSettings.taskbar.position;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  if (themeGrid) {
    themeGrid.innerHTML = '';
    THEMES.forEach((theme) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-option';
      button.dataset.theme = theme.id;
      button.title = theme.name + ' theme';
      button.setAttribute('aria-pressed', 'false');

      const preview = document.createElement('span');
      preview.className = 'theme-preview';
      preview.dataset.theme = theme.id;
      preview.setAttribute('aria-hidden', 'true');
      preview.innerHTML = '<span class="theme-preview-orb"></span>';

      const name = document.createElement('span');
      name.className = 'theme-name';
      name.textContent = theme.name;

      button.append(preview, name);
      button.addEventListener('click', () => {
        osSettings.theme = theme.id;
        applyThemeSettings();
        if (!saveSettings()) {
          showSettingsStatus('Could not save your theme.', true);
        } else {
          showSettingsStatus(theme.name + ' theme applied.');
        }
        refreshThemeUI();
      });

      themeGrid.appendChild(button);
    });
  }

  wallpaperGrid.innerHTML = '';
  WALLPAPERS.forEach((wallpaper) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wallpaper-option';
    button.dataset.wallpaper = wallpaper.id;
    button.title = wallpaper.name + ' wallpaper';

    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.background = wallpaper.css || DEFAULT_WALLPAPER_PREVIEW;

    const name = document.createElement('span');
    name.className = 'wallpaper-name';
    name.textContent = wallpaper.name;

    button.append(swatch, name);
    button.addEventListener('click', () => {
      osSettings.wallpaper = { type: 'preset', id: wallpaper.id, color: osSettings.wallpaper.color, src: '' };
      applyWallpaperSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save your wallpaper.', true);
      } else {
        showSettingsStatus(wallpaper.name + ' wallpaper applied.');
      }
      refreshWallpaperUI();
    });

    wallpaperGrid.appendChild(button);
  });

  if (colorInput) {
    if (osSettings.wallpaper.type === 'color') {
      colorInput.value = osSettings.wallpaper.color;
    }
    colorInput.addEventListener('input', () => {
      osSettings.wallpaper = { type: 'color', color: colorInput.value, id: 'aurora', src: '' };
      applyWallpaperSettings();
      refreshWallpaperUI();
    });
    colorInput.addEventListener('change', () => {
      if (!saveSettings()) {
        showSettingsStatus('Could not save your wallpaper colour.', true);
      } else {
        showSettingsStatus('Custom colour wallpaper applied.');
      }
    });
  }

  if (uploadInput) {
    uploadInput.addEventListener('change', () => {
      const file = uploadInput.files && uploadInput.files[0];
      if (!file) return;
      showSettingsStatus('Preparing your wallpaper…');
      processWallpaperFile(file, (src, error) => {
        uploadInput.value = '';
        if (error) {
          showSettingsStatus(error, true);
          return;
        }

        const previous = osSettings.wallpaper;
        osSettings.wallpaper = { type: 'image', src };
        applyWallpaperSettings();
        if (!saveSettings()) {
          osSettings.wallpaper = previous;
          applyWallpaperSettings();
          showSettingsStatus('That image is too large to save. Try a smaller image.', true);
          return;
        }
        refreshWallpaperUI();
        showSettingsStatus('Custom wallpaper applied.');
      });
    });
  }

  const resetWallpaperBtn = document.getElementById('wallpaper-reset');
  if (resetWallpaperBtn) {
    resetWallpaperBtn.addEventListener('click', () => {
      osSettings.wallpaper = { type: 'preset', id: 'harmony', color: '#1a1030', src: '' };
      applyWallpaperSettings();
      saveSettings();
      refreshWallpaperUI();
      showSettingsStatus('Wallpaper reset to Harmony.');
    });
  }

  cursorGrid.innerHTML = '';
  CURSOR_OPTIONS.forEach(([id, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cursor-option';
    button.dataset.cursor = id;
    button.title = label + ' cursor';

    const preview = document.createElement('span');
    preview.className = 'cursor-preview';
    preview.innerHTML = buildCursorArrow(CURSOR_THEMES[id] || { accent: '#d8d8e8', fill: '#15151f' }, 30);

    const name = document.createElement('span');
    name.textContent = label;

    button.append(preview, name);
    button.addEventListener('click', () => {
      osSettings.cursor.style = id;
      applyCursorSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save cursor settings.', true);
      } else {
        showSettingsStatus(label + ' cursor applied.');
      }
      refreshCursorUI();
    });

    cursorGrid.appendChild(button);
  });

  if (sizeSelect) {
    sizeSelect.value = String(osSettings.cursor.size);
    sizeSelect.addEventListener('change', () => {
      const size = Number(sizeSelect.value);
      osSettings.cursor.size = [24, 32, 40].includes(size) ? size : 24;
      applyCursorSettings();
      if (!saveSettings()) {
        showSettingsStatus('Could not save cursor size.', true);
      } else {
        showSettingsStatus('Cursor size updated.');
      }
    });
  }

  if (trailToggle) {
    trailToggle.checked = !!osSettings.cursor.trail;
    trailToggle.addEventListener('change', () => {
      osSettings.cursor.trail = trailToggle.checked;
      applyCursorSettings();
      saveSettings();
      showSettingsStatus(trailToggle.checked ? 'Neon cursor trail enabled.' : 'Cursor trail disabled.');
    });
  }

  const resetCursorBtn = document.getElementById('cursor-reset');
  if (resetCursorBtn) {
    resetCursorBtn.addEventListener('click', () => {
      osSettings.cursor = { style: 'default', size: 24, trail: false };
      applyCursorSettings();
      saveSettings();
      refreshCursorUI();
      showSettingsStatus('Cursor reset to system default.');
    });
  }

  const replayBtn = document.getElementById('replay-boot');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      closeStartMenu();
      runBootSequence();
    });
  }

  if (taskbarGrid) {
    taskbarGrid.querySelectorAll('.taskbar-position').forEach((button) => {
      button.addEventListener('click', () => {
        const position = button.dataset.taskbarPosition;
        if (!TASKBAR_POSITIONS.includes(position)) return;
        osSettings.taskbar.position = position;
        applyTaskbarSettings();
        layoutDesktopIcons();
        closeStartMenu();
        closeClockWidget();
        if (!saveSettings()) {
          showSettingsStatus('Could not save taskbar position.', true);
        } else {
          showSettingsStatus('Taskbar moved to the ' + position + '.');
        }
        refreshTaskbarUI();
      });
    });
  }

  refreshThemeUI();
  refreshWallpaperUI();
  refreshCursorUI();
  refreshTaskbarUI();
}

/* ==========================================================
   Terminal — a tiny simulated bash
   ========================================================== */
const TERM_USER = 'jonathan';
const TERM_HOST = 'jonathan-os';
const TERM_KERNEL = '7.0.0-48-generic';
const TERM_SESSION_START = Date.now();

const TERM_COMMANDS = [
  'help', 'fastfetch', 'neofetch', 'cowsay', 'cowthink',
  'ls', 'cd', 'pwd', 'cat', 'echo', 'date', 'uptime',
  'uname', 'whoami', 'hostname', 'id', 'history', 'clear', 'exit'
];

const TERM_FS = {
  '~': {
    'about.txt': {
      type: 'file',
      content: `Jonathan Steadman — Linux user, developer, and open-source advocate.

I have used Linux since I was 16 and currently run Linux Mint as my
primary operating system. I enjoy building tools, editing videos, and
exploring alternative operating systems.`
    },
    'skills.txt': {
      type: 'file',
      content: `Linux administration & troubleshooting
Bash / shell scripting
HTML, CSS & JavaScript
Python basics
Git & GitHub
Video editing & technical writing`
    },
    'contact.txt': {
      type: 'file',
      content: `GitHub:   https://github.com/ToothedTomb
YouTube:  https://www.youtube.com/@JonathanSteadman2003
LinkedIn: https://www.linkedin.com/in/jonathan-steadman-b4846a19b/
itch.io:  https://jonathan-linux.itch.io/`
    },
    'README.md': {
      type: 'file',
      content: `# Jonathan OS

A small desktop environment built with HTML, CSS and JavaScript.

Try these commands:
  fastfetch      show system information
  cowsay hello   make an ASCII cow say hello
  help           list every command`
    },
    'projects': { type: 'dir' }
  },
  '~/projects': {
    'christmas-moo.txt': {
      type: 'file',
      content: `Christmas at Moo Meadows — a Vibe Coded 3D Christmas Game
========================================================
A small Three.js Christmas game built for Jonathan OS. Wander a
snowy Christmas Eve pasture as Bella the Christmas cow, collect
magical presents and golden gifts, and jingle-boost your way to a
new festive high score before midnight.

Open it from the Start menu: 🎄 Vibe Coded 3D Christmas Game`
    },
    'nemos.txt': {
      type: 'file',
      content: `NemoS — a text-based editor for the terminal
=============================================
A lightweight editor project created for people who prefer to work in
the terminal. Simple, focused, and keyboard-driven.`
    }
  }
};

const TERM_FF_LOGO = [
  '      ██╗   ██████╗   ███████╗',
  '      ██║  ██╔═══██╗  ██╔════╝',
  '      ██║  ██║   ██║  ███████╗',
  ' ██   ██║  ██║   ██║  ╚════██║',
  ' ╚█████╔╝  ╚██████╔╝  ███████║',
  '  ╚════╝    ╚═════╝   ╚══════╝'
];

const TERM_COW = String.raw`        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||`;

const TERM_COW_THINK = String.raw`        o   ^__^
         o  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||`;

function terminalUptime() {
  const totalMinutes = 3 * 60 + 17 + Math.floor((Date.now() - TERM_SESSION_START) / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} hour${hours === 1 ? '' : 's'}, ${minutes} min${minutes === 1 ? '' : 's'}`;
}

function terminalPwd(cwd) {
  return cwd === '~' ? `/home/${TERM_USER}` : `/home/${TERM_USER}${cwd.slice(1)}`;
}

function termWrapText(text, maxLength) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (!words.length) return [''];

  const lines = [];
  let line = '';
  words.forEach((word) => {
    if (!line) {
      line = word;
    } else if ((line + ' ' + word).length <= maxLength) {
      line += ' ' + word;
    } else {
      lines.push(line);
      line = word;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function initTerminal() {
  const term = document.getElementById('terminal');
  const output = document.getElementById('terminal-output');
  const input = document.getElementById('terminal-input');
  const pathEl = document.getElementById('terminal-path');
  const barPathEl = document.getElementById('terminal-bar-path');
  if (!term || !output || !input || !pathEl) return;

  let cwd = '~';
  const history = [];
  let historyIndex = 0;

  const scrollToBottom = () => { output.scrollTop = output.scrollHeight; };

  const append = (node) => {
    output.appendChild(node);
    scrollToBottom();
  };

  const printLine = (text = '', className = '') => {
    const line = document.createElement('div');
    line.className = 'term-line' + (className ? ' ' + className : '');
    line.textContent = text;
    append(line);
  };

  const printPre = (text, className = '') => {
    const pre = document.createElement('pre');
    pre.className = 'term-pre' + (className ? ' ' + className : '');
    pre.textContent = text;
    append(pre);
  };

  const promptText = () => `${TERM_USER}@${TERM_HOST}:${cwd}$ `;

  const printCommand = (command) => {
    const line = document.createElement('div');
    line.className = 'term-line term-line--cmd';

    const prompt = document.createElement('span');
    prompt.className = 'term-echo-prompt';
    prompt.textContent = promptText();

    const cmd = document.createElement('span');
    cmd.textContent = command;

    line.append(prompt, cmd);
    append(line);
  };

  const updatePrompt = () => {
    pathEl.textContent = cwd;
    if (barPathEl) barPathEl.textContent = cwd;
  };

  const resolvePath = (target) => {
    if (!target) return cwd;

    let value = target.trim();
    let parts;

    if (value === '~') return '~';

    if (value.startsWith('~/')) {
      value = value.slice(2);
      parts = [];
    } else if (value === '/home/jonathan' || value === '/home/jonathan/') {
      return '~';
    } else if (value.startsWith('/home/jonathan/')) {
      value = value.slice('/home/jonathan/'.length);
      parts = [];
    } else if (value.startsWith('/')) {
      return null;
    } else {
      parts = cwd === '~' ? [] : cwd.slice(2).split('/');
    }

    value.split('/').forEach((part) => {
      if (!part || part === '.') return;
      if (part === '..') {
        parts.pop();
        return;
      }
      parts.push(part);
    });

    return parts.length ? '~/' + parts.join('/') : '~';
  };

  const resolveEntry = (path) => {
    if (!path) return null;
    if (path === '~') return { type: 'dir', path: '~' };

    const slash = path.lastIndexOf('/');
    const dir = slash === -1 ? '~' : path.slice(0, slash);
    const name = path.slice(slash + 1);
    const entries = TERM_FS[dir];
    const node = entries && entries[name];
    return node ? { ...node, path } : null;
  };

  const listEntries = (dir) => {
    const entries = TERM_FS[dir];
    if (!entries) return [];

    return Object.keys(entries).map((name) => ({
      name,
      type: entries[name].type
    })).sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  };

  const printEntries = (entries) => {
    const line = document.createElement('div');
    line.className = 'term-line term-ls';

    entries.forEach((entry, index) => {
      if (index) line.appendChild(document.createTextNode('   '));
      const item = document.createElement('span');
      item.className = entry.type === 'dir' ? 'term-dir' : 'term-file';
      item.textContent = entry.name + (entry.type === 'dir' ? '/' : '');
      line.appendChild(item);
    });

    append(line);
  };

  const printFastfetch = () => {
    const block = document.createElement('div');
    block.className = 'term-fastfetch';

    const logo = document.createElement('div');
    logo.className = 'term-ff-logo';
    logo.textContent = TERM_FF_LOGO.join('\n');

    const info = document.createElement('div');
    info.className = 'term-ff-info';
    info.textContent = [
      `${TERM_USER}@${TERM_HOST}`,
      '-'.repeat(TERM_USER.length + TERM_HOST.length + 1),
      'OS: Jonathan OS 27 x86_64',
      'Host: INTEL B75 Desktop',
      `Kernel: ${TERM_KERNEL}`,
      `Uptime: ${terminalUptime()}`,
      'Packages: 3730 (dpkg), 13 (flatpak-system), 7 (flatpak)',
      'Shell: bash 5.2.26',
      'Display (H238): 1920x1080 in 24", 60 Hz [External]',
      'DE: Cinnamon 6.8.7',
      'WM: Muffin (X11)',
      'WM Theme: Mint-Y-Dark-Pink (Mint-Y)',
      'Theme: Mint-Y-Dark-Pink [GTK2/3/4]',
      'Icons: Yaru-magenta-dark [GTK2/3/4]',
      'Font: Ubuntu (10pt) [GTK2/3/4]',
      'Cursor: Bibata-Modern-Classic (24px)',
      'Terminal: Jonathan Terminal',
      'CPU: Intel(R) Core(TM) i3-3240 (4) @ 3.40 GHz',
      'GPU: NVIDIA GeForce GTX 750 [Discrete]',
      'Memory: 4.44 GiB / 7.71 GiB (58%)',
      'Swap: 2.00 GiB / 2.00 GiB (100%)',
      'Disk (/): 767.55 GiB / 937.33 GiB (82%) - ext4',
      'Local IP (enp3s0): 192.168.0.107/24',
      'Locale: en_US.UTF-8'
    ].join('\n');

    block.append(logo, info);
    append(block);
  };

  const printCowsay = (message, thinking) => {
    const lines = termWrapText(message || (thinking ? 'Hmm...' : 'Moo!'), 38);
    const width = Math.max(...lines.map((line) => line.length));
    const bubble = [];

    if (lines.length === 1) {
      bubble.push(' ' + '_'.repeat(width + 3));
      bubble.push(`${thinking ? '(' : '<'} ${lines[0].padEnd(width)} ${thinking ? ')' : '>'}`);
      bubble.push(' ' + '-'.repeat(width + 3));
    } else {
      bubble.push(' ' + '_'.repeat(width + 3));
      lines.forEach((line, index) => {
        if (index === 0) bubble.push('/ ' + line.padEnd(width) + ' \\');
        else if (index === lines.length - 1) bubble.push('\\ ' + line.padEnd(width) + ' /');
        else bubble.push('| ' + line.padEnd(width) + ' |');
      });
      bubble.push(' ' + '-'.repeat(width + 3));
    }

    bubble.push(thinking ? TERM_COW_THINK : TERM_COW);
    printPre(bubble.join('\n'), 'term-cow');
  };

  const printHelp = () => {
    printPre([
      'Jonathan OS Terminal — available commands',
      '',
      '  help                 show this help',
      '  fastfetch, neofetch  display system information',
      '  cowsay <message>     an ASCII cow says your message',
      '  cowthink <message>   an ASCII cow thinks your message',
      '  ls [directory]       list files',
      '  cd <directory>       change directory',
      '  pwd                  print working directory',
      '  cat <file>           print a file',
      '  echo <text>          print text',
      '  date                 show the current date and time',
      '  uptime               show system uptime',
      '  uname [-a]           show system information',
      '  whoami               show the current user',
      '  hostname             show the machine name',
      '  id                   show user and group IDs',
      '  history              show command history',
      '  clear                clear the terminal',
      '  exit                 close the terminal'
    ].join('\n'));
  };

  const printHistory = () => {
    if (!history.length) {
      printLine('No commands in history.', 'term-line--muted');
      return;
    }
    printPre(history.map((command, index) => `${String(index + 1).padStart(4, ' ')}  ${command}`).join('\n'));
  };

  const runCommand = (raw) => {
    const command = raw.trim();
    if (!command) return;

    history.push(command);
    historyIndex = history.length;
    printCommand(command);

    const match = command.match(/^(\S+)(?:\s+([\s\S]*))?$/);
    const verb = match[1].toLowerCase();
    const args = (match[2] || '').trim();

    switch (verb) {
      case 'help':
        printHelp();
        break;

      case 'fastfetch':
      case 'neofetch':
        printFastfetch();
        break;

      case 'cowsay':
      case 'cowthink':
        printCowsay(args, verb === 'cowthink');
        break;

      case 'ls': {
        const target = args ? resolvePath(args.split(/\s+/)[0]) : cwd;
        const entry = target ? resolveEntry(target) : null;
        if (!entry || entry.type !== 'dir') {
          printLine(`ls: cannot access '${args.split(/\s+/)[0] || cwd}': No such file or directory`, 'term-line--error');
        } else {
          printEntries(listEntries(entry.path));
        }
        break;
      }

      case 'cd': {
        const target = resolvePath(args || '~');
        const entry = target ? resolveEntry(target) : null;
        if (!entry || entry.type !== 'dir') {
          printLine(`cd: no such file or directory: ${args || '~'}`, 'term-line--error');
        } else {
          cwd = entry.path;
          updatePrompt();
        }
        break;
      }

      case 'pwd':
        printLine(terminalPwd(cwd));
        break;

      case 'cat': {
        const target = args ? resolvePath(args.split(/\s+/)[0]) : null;
        const entry = target ? resolveEntry(target) : null;
        if (!args) {
          printLine('cat: missing operand', 'term-line--error');
        } else if (!entry) {
          printLine(`cat: ${args.split(/\s+/)[0]}: No such file or directory`, 'term-line--error');
        } else if (entry.type === 'dir') {
          printLine(`cat: ${args.split(/\s+/)[0]}: Is a directory`, 'term-line--error');
        } else {
          printPre(entry.content);
        }
        break;
      }

      case 'echo':
        printLine(args, 'term-line--success');
        break;

      case 'date':
        printLine(new Date().toLocaleString([], {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit'
        }));
        break;

      case 'uptime': {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        printLine(` ${time} up ${terminalUptime()}, 1 user, load average: 0.42, 0.35, 0.29`);
        break;
      }

      case 'uname':
        if (!args) printLine('Linux');
        else if (args === '-a') printLine(`Linux ${TERM_HOST} ${TERM_KERNEL} #48-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`);
        else if (args === '-r') printLine(TERM_KERNEL);
        else if (args === '-n') printLine(TERM_HOST);
        else if (args === '-m') printLine('x86_64');
        else printLine(`uname: invalid option -- '${args}'`, 'term-line--error');
        break;

      case 'whoami':
        printLine(TERM_USER);
        break;

      case 'hostname':
        printLine(TERM_HOST);
        break;

      case 'id':
        printLine(`uid=1000(${TERM_USER}) gid=1000(${TERM_USER}) groups=1000(${TERM_USER}),4(adm),24(cdrom),27(sudo),30(dip),46(plugdev),100(users)`);
        break;

      case 'history':
        printHistory();
        break;

      case 'clear':
        output.innerHTML = '';
        break;

      case 'exit':
        printLine('logout', 'term-line--muted');
        setTimeout(() => closeApp('terminal'), 250);
        break;

      case 'sudo':
        printLine(`[sudo] password for ${TERM_USER}:`, 'term-line--muted');
        printLine('Sorry, try again.', 'term-line--error');
        printLine('sudo: 1 incorrect password attempt', 'term-line--error');
        break;

      default:
        printLine(`bash: ${verb}: command not found`, 'term-line--error');
        printLine("Type 'help' for a list of commands.", 'term-line--muted');
    }
  };

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const value = input.value;
      input.value = '';
      runCommand(value);
      historyIndex = history.length;
      input.focus();
      scrollToBottom();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] || '';
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex >= history.length) return;
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = historyIndex === history.length ? '' : history[historyIndex];
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const value = input.value;
      if (!value || value.includes(' ')) return;
      const matches = TERM_COMMANDS.filter((command) => command.startsWith(value));
      if (matches.length === 1) {
        input.value = matches[0];
      } else if (matches.length > 1) {
        printLine(matches.join('   '), 'term-line--muted');
      }
    }
  });

  term.addEventListener('click', (event) => {
    if (event.target === input) return;
    const selection = window.getSelection();
    if (selection && selection.toString()) return;
    input.focus();
  });

  updatePrompt();
  printLine('Jonathan OS 27 — bash 5.2.26', 'term-line--success');
  printLine(`Welcome, ${TERM_USER}. This is a simulated Linux terminal running in your browser.`, 'term-line--muted');
  printLine("Type 'help' for a list of commands, or try 'fastfetch' and 'cowsay hello'.", 'term-line--muted');
  printLine('');
  scrollToBottom();
  setTimeout(() => input.focus(), 80);
}

/* ==========================================================
   Clock widget & calendar
   ========================================================== */
let clockIntervalId = null;
let calendarCursor = null;
let clockWidget = null;
let clockWidgetOpen = false;

const CLOCK_WIDGET_MARKUP = `
  <div class="clock-widget-head">
    <span class="clock-widget-title">Clock</span>
    <button type="button" class="clock-widget-close" id="clock-widget-close" title="Close clock" aria-label="Close clock">✕</button>
  </div>
  <div class="clock-widget-body">
    <div class="clock-face" aria-hidden="true">
      <div class="clock-numerals" id="clock-numerals"></div>
      <div class="clock-hand clock-hand--hour" id="clock-hour-hand"></div>
      <div class="clock-hand clock-hand--minute" id="clock-minute-hand"></div>
      <div class="clock-hand clock-hand--second" id="clock-second-hand"></div>
      <div class="clock-center"></div>
    </div>
    <div class="clock-digital" id="clock-digital">--:--:--</div>
    <div class="clock-full-date" id="clock-full-date">Loading date…</div>
    <div class="clock-timezone" id="clock-timezone">Local time</div>
    <div class="clock-calendar">
      <div class="calendar-head">
        <button type="button" class="calendar-nav" id="calendar-prev" title="Previous month" aria-label="Previous month">‹</button>
        <span class="calendar-title" id="calendar-title">Month</span>
        <button type="button" class="calendar-nav" id="calendar-next" title="Next month" aria-label="Next month">›</button>
      </div>
      <div class="calendar-grid" id="calendar-grid"></div>
    </div>
  </div>
`;

function updateClockWidget() {
  const now = new Date();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const hourHand = document.getElementById('clock-hour-hand');
  const minuteHand = document.getElementById('clock-minute-hand');
  const secondHand = document.getElementById('clock-second-hand');
  const digital = document.getElementById('clock-digital');
  const fullDate = document.getElementById('clock-full-date');
  const timezone = document.getElementById('clock-timezone');

  if (hourHand) hourHand.style.transform = `rotate(${hours * 30}deg)`;
  if (minuteHand) minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
  if (secondHand) secondHand.style.transform = `rotate(${seconds * 6}deg)`;

  if (digital) {
    digital.textContent = now.toLocaleTimeString([], {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }
  if (fullDate) {
    fullDate.textContent = now.toLocaleDateString([], {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }
  if (timezone) {
    let zoneName = 'Local time';
    try {
      zoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time';
    } catch (err) {
      zoneName = 'Local time';
    }
    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? '+' : '-';
    const offsetHours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
    const offsetMinutes = String(Math.abs(offset) % 60).padStart(2, '0');
    timezone.textContent = `${zoneName} · UTC${sign}${offsetHours}:${offsetMinutes}`;
  }
}

function renderClockCalendar() {
  const grid = document.getElementById('calendar-grid');
  const title = document.getElementById('calendar-title');
  if (!grid || !title || !calendarCursor) return;

  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  title.textContent = calendarCursor.toLocaleDateString([], { month: 'long', year: 'numeric' });

  const today = new Date();
  const startOffset = new Date(year, month, 1).getDay();
  const gridStart = new Date(year, month, 1 - startOffset);

  grid.innerHTML = '';
  ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach((day) => {
    const cell = document.createElement('span');
    cell.className = 'calendar-dow';
    cell.textContent = day;
    grid.appendChild(cell);
  });

  for (let i = 0; i < 42; i++) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const cell = document.createElement('span');
    cell.className = 'calendar-day';
    if (date.getMonth() !== month) cell.classList.add('other');
    if (date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate()) {
      cell.classList.add('today');
    }
    cell.textContent = String(date.getDate());
    grid.appendChild(cell);
  }
}

function openClockWidget() {
  if (!clockWidget) return;
  clockWidgetOpen = true;
  clockWidget.classList.add('open');
  clockWidget.setAttribute('aria-hidden', 'false');
  clockEl.setAttribute('aria-expanded', 'true');

  const now = new Date();
  calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
  renderClockCalendar();
  updateClockWidget();
}

function closeClockWidget() {
  if (!clockWidget) return;
  clockWidgetOpen = false;
  clockWidget.classList.remove('open');
  clockWidget.setAttribute('aria-hidden', 'true');
  clockEl.setAttribute('aria-expanded', 'false');
}

function toggleClockWidget() {
  if (clockWidgetOpen) {
    closeClockWidget();
  } else {
    openClockWidget();
  }
}

function initClockWidget() {
  if (!clockEl) return;

  clockWidget = document.createElement('div');
  clockWidget.className = 'clock-widget';
  clockWidget.id = 'clock-widget';
  clockWidget.setAttribute('role', 'dialog');
  clockWidget.setAttribute('aria-label', 'Clock and calendar');
  clockWidget.setAttribute('aria-hidden', 'true');
  clockWidget.innerHTML = CLOCK_WIDGET_MARKUP;
  document.body.appendChild(clockWidget);

  clockEl.setAttribute('aria-haspopup', 'dialog');
  clockEl.setAttribute('aria-expanded', 'false');

  const numerals = document.getElementById('clock-numerals');
  if (numerals) {
    numerals.innerHTML = '';
    for (let i = 1; i <= 12; i++) {
      const angle = i * 30;
      const wrapper = document.createElement('span');
      wrapper.className = 'clock-numeral';
      wrapper.style.setProperty('--angle', angle + 'deg');
      wrapper.style.setProperty('--counter', (-angle) + 'deg');

      const label = document.createElement('span');
      label.textContent = String(i);
      wrapper.appendChild(label);
      numerals.appendChild(wrapper);
    }
  }

  const now = new Date();
  calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
  renderClockCalendar();
  updateClockWidget();

  if (clockIntervalId) clearInterval(clockIntervalId);
  clockIntervalId = setInterval(updateClockWidget, 1000);

  const closeButton = document.getElementById('clock-widget-close');
  const prevButton = document.getElementById('calendar-prev');
  const nextButton = document.getElementById('calendar-next');

  if (closeButton) closeButton.addEventListener('click', closeClockWidget);

  if (prevButton) {
    prevButton.addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      renderClockCalendar();
    });
  }
  if (nextButton) {
    nextButton.addEventListener('click', () => {
      calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      renderClockCalendar();
    });
  }

  document.addEventListener('click', (e) => {
    if (!clockWidgetOpen) return;
    if (clockWidget.contains(e.target) || clockEl.contains(e.target)) return;
    closeClockWidget();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && clockWidgetOpen) {
      closeClockWidget();
      clockEl.focus();
    }
  });
}

initClockWidget();

/* ==========================================================
   Boot sequence — 20 seconds, skippable
   ========================================================== */
const BOOT_DURATION = 20000;

const BOOT_LOG_ENTRIES = [
  [400, 'Started Journal Service.'],
  [1500, 'Started Load Kernel Modules.'],
  [2600, 'Mounted Kernel File System.'],
  [3800, 'Reached target Basic System.'],
  [5000, 'Started D-Bus System Message Bus.'],
  [6300, 'Started Network Manager.'],
  [7600, 'Initialised NVIDIA GeForce GTX 750.'],
  [8900, 'Started Bluetooth Service.'],
  [10200, 'Started CUPS Scheduler.'],
  [11500, 'Started Power Profiles daemon.'],
  [12800, 'Mounted /home — 767.5 GiB used.'],
  [14100, 'Started Light Display Manager.'],
  [15400, 'Loaded user preferences — wallpaper · cursor · taskbar.'],
  [16700, 'Started Cinnamon Session.'],
  [18000, 'Started Jonathan OS Desktop.'],
  [19300, 'Reached target Graphical Interface.']
];

let bootComplete = true;
let bootRafId = null;
let bootTimers = [];
const bootWaiters = [];

function bootStatusFor(percent) {
  if (percent < 10) return 'Loading kernel modules…';
  if (percent < 25) return 'Mounting file systems…';
  if (percent < 45) return 'Starting system services…';
  if (percent < 62) return 'Detecting hardware…';
  if (percent < 78) return 'Starting display manager…';
  if (percent < 92) return 'Launching desktop environment…';
  if (percent < 100) return 'Almost ready…';
  return 'Desktop ready';
}

function appendBootLog(message, kind) {
  const log = document.getElementById('boot-log');
  if (!log) return;

  const line = document.createElement('div');
  line.className = 'boot-log-line';

  const badge = document.createElement('span');
  badge.className = kind === 'skip' ? 'skip' : 'ok';
  badge.textContent = kind === 'skip' ? '[ SKIP ]' : '[  OK  ]';

  const msg = document.createElement('span');
  msg.className = 'msg';
  msg.textContent = message;

  line.append(badge, msg);
  log.appendChild(line);
}

function clearBootTimers() {
  if (bootRafId) {
    cancelAnimationFrame(bootRafId);
    bootRafId = null;
  }
  bootTimers.forEach((timer) => clearTimeout(timer));
  bootTimers = [];
}

function bootKeyHandler(event) {
  if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    event.stopPropagation();
    finishBootSequence(true);
  }
}

function bootClickHandler() {
  finishBootSequence(true);
}

function finishBootSequence(skipped) {
  const screen = document.getElementById('boot-screen');
  if (!screen || screen.classList.contains('boot-exit')) return;

  clearBootTimers();
  window.removeEventListener('keydown', bootKeyHandler, true);
  screen.removeEventListener('click', bootClickHandler);

  const fill = document.getElementById('boot-progress-fill');
  const percent = document.getElementById('boot-percent');
  const status = document.getElementById('boot-status-text');
  const progress = document.getElementById('boot-progress');

  if (fill) fill.style.width = '100%';
  if (percent) percent.textContent = '100%';
  if (status) status.textContent = 'Desktop ready';
  if (progress) progress.setAttribute('aria-valuenow', '100');
  if (skipped) appendBootLog('Boot skipped — starting desktop.', 'skip');

  screen.classList.add('boot-exit');
  document.body.classList.add('booted');

  bootComplete = true;
  bootWaiters.splice(0).forEach((callback) => {
    try {
      callback();
    } catch (err) {
      console.error(err);
    }
  });

  bootTimers.push(setTimeout(() => screen.classList.add('boot-hidden'), 900));
}

function runBootSequence() {
  const screen = document.getElementById('boot-screen');
  if (!screen) return;

  clearBootTimers();
  window.removeEventListener('keydown', bootKeyHandler, true);
  screen.removeEventListener('click', bootClickHandler);
  screen.classList.remove('boot-exit', 'boot-hidden');

  const log = document.getElementById('boot-log');
  const fill = document.getElementById('boot-progress-fill');
  const percent = document.getElementById('boot-percent');
  const status = document.getElementById('boot-status-text');
  const progress = document.getElementById('boot-progress');

  if (log) log.innerHTML = '';
  if (fill) fill.style.width = '0%';
  if (percent) percent.textContent = '0%';
  if (status) status.textContent = 'Starting system…';
  if (progress) progress.setAttribute('aria-valuenow', '0');

  const startedAt = performance.now();
  let lastPercent = -1;
  let lastStatus = '';

  const frame = (now) => {
    const ratio = Math.min((now - startedAt) / BOOT_DURATION, 1);
    const pct = Math.floor(ratio * 100);

    if (pct !== lastPercent) {
      lastPercent = pct;
      if (fill) fill.style.width = (ratio * 100) + '%';
      if (percent) percent.textContent = pct + '%';
      if (progress) progress.setAttribute('aria-valuenow', String(pct));
    }

    const statusText = bootStatusFor(pct);
    if (status && statusText !== lastStatus) {
      status.textContent = statusText;
      lastStatus = statusText;
    }

    if (ratio < 1) {
      bootRafId = requestAnimationFrame(frame);
    } else {
      finishBootSequence(false);
    }
  };

  bootRafId = requestAnimationFrame(frame);

  BOOT_LOG_ENTRIES.forEach(([time, message]) => {
    bootTimers.push(setTimeout(() => appendBootLog(message), time));
  });

  window.addEventListener('keydown', bootKeyHandler, true);
  screen.addEventListener('click', bootClickHandler);
}

function whenBootReady(callback) {
  if (bootComplete) {
    callback();
  } else {
    bootWaiters.push(callback);
  }
}

applyThemeSettings();
applyWallpaperSettings();
applyCursorSettings();
applyTaskbarSettings();

(function initBootSequence() {
  const screen = document.getElementById('boot-screen');
  if (!screen) return;
  bootComplete = false;
  runBootSequence();
})();

/* ---------- Initialization & Setup ---------- */
window.addEventListener('load', () => {
  // 1. Setup Desktop Icons
  document.querySelectorAll('.desktop-icon').forEach((el) => {
    makeIconDraggable(el);

    let wasDragged = false;
    el.addEventListener('mousedown', () => { wasDragged = false; });
    el.addEventListener('mousemove', () => { wasDragged = true; });

    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (!wasDragged) {
        launchFromTrigger(el);
      }
    });
  });
  layoutDesktopIcons();

  // 2. Setup Start Menu Items
  document.querySelectorAll('.start-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      launchFromTrigger(el);
    });
  });

  // 2b. Start menu search
  const startSearch = document.getElementById('start-search-input');
  if (startSearch) {
    startSearch.addEventListener('input', () => {
      const query = startSearch.value.trim().toLowerCase();
      startMenu.querySelectorAll('.start-item').forEach((item) => {
        const matches = !query || item.textContent.toLowerCase().includes(query);
        item.classList.toggle('search-hidden', !matches);
      });
    });
  }

  // 2c. Start menu restart button
  const startReplayBtn = document.getElementById('start-replay-boot');
  if (startReplayBtn) {
    startReplayBtn.addEventListener('click', () => {
      closeStartMenu();
      runBootSequence();
    });
  }

  // 2d. Show desktop button
  const showDesktopBtn = document.getElementById('show-desktop');
  if (showDesktopBtn) {
    showDesktopBtn.addEventListener('click', toggleShowDesktop);
  }

  // 3. Auto-open (prefers <body data-auto-open="...">, then falls back to URL)
  const autoOpenAttr = document.body.dataset.autoOpen;
  let autoOpen = autoOpenAttr || 'home';
  if (!autoOpenAttr) {
    const path = window.location.pathname;
    if (path.includes('education')) autoOpen = 'education';
    if (path.includes('MySystemInfo')) autoOpen = 'sysinfo';
  }
  whenBootReady(() => openApp(autoOpen));
});

/* ---------- 3D Christmas Game Logic (Vibe Coded) ---------- */
const COW_BEST_KEY = 'moo_meadows_best';
const COW_SOUND_KEY = 'moo_meadows_sound';
const COW_RUN_SECONDS = 60;
const COW_START = { x: 0, z: 3 };
const COW_BOUNDS = { x: 37, z: 25 };
const COW_TUFT_COUNT = 12;
const COW_COMBO_WINDOW = 4;
const COW_MOO_BOOST_TIME = 2.4;
const COW_MOO_COOLDOWN = 5;

function getCowBestScore() {
  try {
    const value = parseInt(localStorage.getItem(COW_BEST_KEY) || '0', 10);
    return Number.isFinite(value) ? value : 0;
  } catch (err) {
    return 0;
  }
}

function stopGame() {
  gameLoadToken++;
  if (gameLoopId) {
    cancelAnimationFrame(gameLoopId);
    gameLoopId = null;
  }
  if (activeGame) {
    try { activeGame.destroy(); } catch (err) { /* ignore teardown errors */ }
    activeGame = null;
  }
}

function initGame() {
  stopGame();

  const container = document.getElementById('game-container');
  const canvas = document.getElementById('game-canvas');
  if (!container || !canvas) return;

  const root = container.closest('.window') || document;
  const scoreEl = root.querySelector('#game-score');
  const bestEl = root.querySelector('#game-best');
  const timeEl = root.querySelector('#game-time');
  const comboEl = root.querySelector('#game-combo');
  const comboBox = root.querySelector('#game-combo-box');
  const mooEl = root.querySelector('#game-moo');
  const startEl = root.querySelector('#game-start');
  const pausedEl = root.querySelector('#game-paused');
  const gameOverEl = root.querySelector('#game-over');
  const finalScoreEl = root.querySelector('#final-score');
  const finalBestEl = root.querySelector('#final-best');
  const finalGrassEl = root.querySelector('#final-grass');
  const finalComboEl = root.querySelector('#final-combo');
  const startBtn = root.querySelector('#start-game-btn');
  const restartBtn = root.querySelector('#restart-btn');
  const resumeBtn = root.querySelector('#resume-game-btn');
  const pauseBtn = root.querySelector('#game-pause-btn');
  const soundBtn = root.querySelector('#game-sound-btn');
  const touchUp = root.querySelector('#touch-up');
  const touchDown = root.querySelector('#touch-down');
  const touchLeft = root.querySelector('#touch-left');
  const touchRight = root.querySelector('#touch-right');
  const touchMoo = root.querySelector('#touch-moo');

  const savedBest = getCowBestScore();
  if (bestEl) bestEl.textContent = String(savedBest);
  if (finalBestEl) finalBestEl.textContent = String(savedBest);

  const token = gameLoadToken;

  const bootGame = () => {
    if (token !== gameLoadToken || !document.body.contains(canvas)) return;
    try {
      activeGame = startThreeJSCowGame({
        canvas, container, scoreEl, bestEl, timeEl, comboEl, comboBox, mooEl,
        startEl, pausedEl, gameOverEl, finalScoreEl, finalBestEl, finalGrassEl, finalComboEl,
        startBtn, restartBtn, resumeBtn, pauseBtn, soundBtn,
        touchUp, touchDown, touchLeft, touchRight, touchMoo
      });
    } catch (err) {
      console.error('Unable to start the 3D Christmas game:', err);
      container.innerHTML = '<div class="game-error"><strong>Could not start Christmas at Moo Meadows</strong><p>This vibe-coded 3D Christmas game needs WebGL. Try a different browser or enable hardware acceleration.</p></div>';
    }
  };

  if (window.THREE) {
    bootGame();
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.onload = bootGame;
  script.onerror = () => {
    if (token !== gameLoadToken) return;
    container.innerHTML = '<div class="game-error"><strong>Could not load Three.js</strong><p>Check your internet connection and reopen Christmas at Moo Meadows.</p></div>';
  };
  document.head.appendChild(script);
}

function startThreeJSCowGame(refs) {
  const {
    canvas, container, scoreEl, bestEl, timeEl, comboEl, comboBox, mooEl,
    startEl, pausedEl, gameOverEl, finalScoreEl, finalBestEl, finalGrassEl, finalComboEl,
    startBtn, restartBtn, resumeBtn, pauseBtn, soundBtn,
    touchUp, touchDown, touchLeft, touchRight, touchMoo
  } = refs;

  const gameWin = container.closest('.window');
  const mooBox = mooEl ? mooEl.closest('.hud-item') : null;
  const timeBox = timeEl ? timeEl.closest('.hud-item') : null;
  let destroyed = false;
  let state = 'menu'; // menu | playing | paused | over

  let cowX = COW_START.x;
  let cowZ = COW_START.z;
  let cowYaw = 0;
  let cowModel = null;
  let cowRefs = null;

  let score = 0;
  let grassEaten = 0;
  let combo = 1;
  let comboTimer = 0;
  let topCombo = 1;
  let timeLeft = COW_RUN_SECONDS;
  let mooCooldown = 0;
  let mooBoostTimer = 0;
  let mouthGrassTimer = 0;
  let walkPhase = 0;
  let lastFrame = 0;
  let elapsed = 0;

  const keys = { forward: false, backward: false, left: false, right: false };
  const obstacles = [];
  const clouds = [];
  const tufts = [];
  const particles = [];
  const shockwaves = [];

  // --- Renderer / Scene ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x08152b);
  scene.fog = new THREE.Fog(0x13294f, 48, 125);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 220);
  camera.position.set(0, 6.6, 13.5);
  camera.lookAt(0, 2.0, 1.5);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // --- Lighting (moonlit Christmas Eve) ---
  scene.add(new THREE.HemisphereLight(0xbcd6ff, 0x24314d, 1.0));
  scene.add(new THREE.AmbientLight(0xdfeaff, 0.3));

  const sunLight = new THREE.DirectionalLight(0xdbe8ff, 0.95);
  sunLight.position.set(-28, 38, 20);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.left = -48;
  sunLight.shadow.camera.right = 48;
  sunLight.shadow.camera.top = 46;
  sunLight.shadow.camera.bottom = -46;
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 110;
  sunLight.shadow.bias = -0.0008;
  scene.add(sunLight);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(4.5, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xfff8e0, fog: false })
  );
  moon.position.set(-46, 42, -78);
  scene.add(moon);
  const moonGlow = new THREE.Mesh(
    new THREE.SphereGeometry(6.8, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xfff2c4, transparent: true, opacity: 0.16, depthWrite: false, fog: false })
  );
  moonGlow.position.copy(moon.position);
  scene.add(moonGlow);

  // --- Stars ---
  const skyStarsGeo = new THREE.BufferGeometry();
  const skyStarPositions = new Float32Array(170 * 3);
  for (let i = 0; i < 170; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 95 + Math.random() * 35;
    skyStarPositions[i * 3] = Math.cos(angle) * radius;
    skyStarPositions[i * 3 + 1] = 18 + Math.random() * 68;
    skyStarPositions[i * 3 + 2] = Math.sin(angle) * radius - 35;
  }
  skyStarsGeo.setAttribute('position', new THREE.BufferAttribute(skyStarPositions, 3));
  const skyStars = new THREE.Points(skyStarsGeo, new THREE.PointsMaterial({
    color: 0xe8f2ff, size: 0.7, sizeAttenuation: true, transparent: true, opacity: 0.9, depthWrite: false, fog: false
  }));
  scene.add(skyStars);

  // --- Snow-covered ground & patches ---
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 170),
    new THREE.MeshLambertMaterial({ color: 0xdce9fb })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const patchGeo = new THREE.CircleGeometry(1, 24);
  const patchColors = [0xeaf3ff, 0xcfe0f6, 0xffffff, 0xd6e5f9];
  const patchSpots = [
    [-12, 6, 13, 0.8, 0], [16, -8, 11, 0.7, 1], [4, 16, 10, 0.6, 2],
    [-22, -12, 9, 0.8, 3], [24, 12, 12, 0.7, 2], [-4, -16, 12, 0.6, 0],
    [10, 4, 8, 0.9, 1], [-28, 2, 8, 0.7, 2]
  ];
  patchSpots.forEach(([x, z, sx, sz, ci]) => {
    const patch = new THREE.Mesh(patchGeo, new THREE.MeshLambertMaterial({ color: patchColors[ci] }));
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(x, 0.012, z);
    patch.scale.set(sx, sz, 1);
    patch.receiveShadow = true;
    scene.add(patch);
  });

  const pathMat = new THREE.MeshLambertMaterial({ color: 0xbcd0e8 });
  const pathGeo = new THREE.CircleGeometry(1, 14);
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const px = (1 - t) * (1 - t) * 26.5 + 2 * (1 - t) * t * 12 + t * t * (-6);
    const pz = (1 - t) * (1 - t) * (-15) + 2 * (1 - t) * t * (-8) + t * t * 15;
    const piece = new THREE.Mesh(pathGeo, pathMat);
    piece.rotation.x = -Math.PI / 2;
    piece.position.set(px, 0.016, pz);
    piece.scale.set(1.4 + (i % 3) * 0.25, 0.95 + (i % 2) * 0.2, 1);
    piece.receiveShadow = true;
    scene.add(piece);
  }

  // --- Distant hills ---
  const hillMats = [
    new THREE.MeshLambertMaterial({ color: 0xdbe8f8 }),
    new THREE.MeshLambertMaterial({ color: 0xc4d6ee })
  ];
  const hillSpecs = [
    [-70, -55, 26, 9, 0], [0, -78, 32, 10, 1], [68, -50, 24, 8, 0],
    [86, 10, 22, 7, 1], [-86, 5, 24, 8, 0], [-65, 65, 28, 9, 1], [72, 62, 26, 8, 0]
  ];
  hillSpecs.forEach(([hx, hz, hr, hh, mi]) => {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), hillMats[mi]);
    hill.scale.set(hr, hh, hr * 0.8);
    hill.position.set(hx, -1.5, hz);
    scene.add(hill);
  });

  // --- Clouds ---
  const cloudMat = new THREE.MeshLambertMaterial({
    color: 0xe3edf9,
    emissive: 0x5b7898,
    emissiveIntensity: 0.35
  });
  const cloudGeo = new THREE.SphereGeometry(1, 10, 8);
  const cloudSpecs = [
    [-35, 22, -45, 1.5], [8, 26, -55, 1.8], [40, 21, -35, 1.3],
    [-15, 24, -20, 1.2], [25, 25, 5, 1.4], [-45, 23, 20, 1.3]
  ];
  cloudSpecs.forEach(([cx, cy, cz, cs], idx) => {
    const cloud = new THREE.Group();
    [[0, 0, 0, 1.3], [-1.4, -0.2, 0.1, 0.95], [1.45, -0.15, -0.1, 1.0], [0.4, 0.45, 0, 0.85]].forEach(([dx, dy, dz, bs]) => {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set(dx, dy, dz);
      puff.scale.set(bs * 1.4, bs * 0.75, bs);
      cloud.add(puff);
    });
    cloud.position.set(cx, cy, cz);
    cloud.scale.setScalar(cs);
    cloud.userData.speed = 0.35 + (idx % 3) * 0.22;
    scene.add(cloud);
    clouds.push(cloud);
  });

  // --- Snowfall ---
  const SNOW_COUNT = 420;
  const snowGeo = new THREE.BufferGeometry();
  const snowPositions = new Float32Array(SNOW_COUNT * 3);
  const snowSpeeds = new Float32Array(SNOW_COUNT);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPositions[i * 3] = (Math.random() * 2 - 1) * 56;
    snowPositions[i * 3 + 1] = Math.random() * 26;
    snowPositions[i * 3 + 2] = (Math.random() * 2 - 1) * 46;
    snowSpeeds[i] = 1.3 + Math.random() * 2.2;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowPoints = new THREE.Points(snowGeo, new THREE.PointsMaterial({
    color: 0xffffff, size: 0.22, sizeAttenuation: true, transparent: true, opacity: 0.88, depthWrite: false
  }));
  scene.add(snowPoints);

  // --- Fence around the pasture ---
  (function buildFence() {
    const wood = new THREE.MeshLambertMaterial({ color: 0x7a5235 });
    const woodDark = new THREE.MeshLambertMaterial({ color: 0x5f3e28 });
    const postGeo = new THREE.BoxGeometry(0.28, 1.5, 0.28);
    const railXGeo = new THREE.BoxGeometry(80, 0.16, 0.14);
    const railZGeo = new THREE.BoxGeometry(0.14, 0.16, 56);
    const addPost = (x, z) => {
      const post = new THREE.Mesh(postGeo, wood);
      post.position.set(x, 0.75, z);
      scene.add(post);
    };
    for (let x = -40; x <= 40; x += 5) { addPost(x, -28); addPost(x, 28); }
    for (let z = -25; z <= 25; z += 5) { addPost(-40, z); addPost(40, z); }
    [0.55, 1.15].forEach((y) => {
      [-28, 28].forEach((z) => {
        const rail = new THREE.Mesh(railXGeo, woodDark);
        rail.position.set(0, y, z);
        scene.add(rail);
      });
      [-40, 40].forEach((x) => {
        const rail = new THREE.Mesh(railZGeo, woodDark);
        rail.position.set(x, y, 0);
        scene.add(rail);
      });
    });
    const snowMat = new THREE.MeshLambertMaterial({ color: 0xf4f9ff });
    const snowXGeo = new THREE.BoxGeometry(80, 0.09, 0.22);
    const snowZGeo = new THREE.BoxGeometry(0.22, 0.09, 56);
    [0.55, 1.15].forEach((y) => {
      [-28, 28].forEach((z) => {
        const snowRail = new THREE.Mesh(snowXGeo, snowMat);
        snowRail.position.set(0, y + 0.12, z);
        scene.add(snowRail);
      });
      [-40, 40].forEach((x) => {
        const snowRail = new THREE.Mesh(snowZGeo, snowMat);
        snowRail.position.set(x, y + 0.12, 0);
        scene.add(snowRail);
      });
    });
  })();

  // --- Christmas trees ---
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.36, 2.4, 8);
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x6b4429 });
  const treeSnowMat = new THREE.MeshLambertMaterial({ color: 0xf4f9ff });
  const treeGreenMats = [0x17603a, 0x1b6b40, 0x12502f].map((c) => new THREE.MeshLambertMaterial({ color: c }));
  const ornamentMats = [0xe53935, 0xffd166, 0x4fa3ff, 0xf78fb3, 0x9be564].map((c) =>
    new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.35 })
  );
  const treeStarMat = new THREE.MeshLambertMaterial({ color: 0xffe066, emissive: 0xffb300, emissiveIntensity: 0.95 });
  const treeStarGeo = new THREE.OctahedronGeometry(0.34, 0);
  const ornamentGeo = new THREE.SphereGeometry(0.12, 7, 5);
  const tierGeo = new THREE.ConeGeometry(1.55, 1.75, 9);
  const tierSpecs = [
    [1.6, 1.12, 1.08],
    [2.55, 0.94, 0.98],
    [3.45, 0.74, 0.88],
    [4.3, 0.54, 0.78]
  ];
  function makeTree(x, z, scale, background) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 1.05;
    trunk.castShadow = !background;
    group.add(trunk);
    const seed = Math.abs(Math.round(x * 7 + z * 13));
    tierSpecs.forEach(([y, s, h], i) => {
      const tier = new THREE.Mesh(tierGeo, treeGreenMats[(seed + i) % treeGreenMats.length]);
      tier.position.y = y;
      tier.scale.set(s, h, s);
      tier.castShadow = !background;
      group.add(tier);
      if (!background || i >= 2) {
        const snow = new THREE.Mesh(tierGeo, treeSnowMat);
        snow.position.y = y + h * 0.4375;
        snow.scale.set(s * 0.62, h * 0.5, s * 0.62);
        group.add(snow);
      }
      if (!background && i < 3) {
        for (let k = 0; k < 4; k++) {
          const ang = (k / 4) * Math.PI * 2 + seed * 0.7 + i * 0.9;
          const dy = -(0.06 + (k % 2) * 0.28) * h;
          const rad = 1.55 * s * (0.5 - dy / (1.75 * h)) + 0.02;
          const orb = new THREE.Mesh(ornamentGeo, ornamentMats[(seed + i * 2 + k) % ornamentMats.length]);
          orb.position.set(Math.cos(ang) * rad, y + dy, Math.sin(ang) * rad);
          group.add(orb);
        }
      }
    });
    const star = new THREE.Mesh(treeStarGeo, treeStarMat);
    star.position.y = 5.25;
    star.scale.set(0.85, 1.15, 0.85);
    star.rotation.y = Math.PI / 4;
    group.add(star);
    group.position.set(x, 0, z);
    group.scale.setScalar(scale);
    group.rotation.y = x * 0.37 + z * 0.71;
    scene.add(group);
    if (!background) obstacles.push({ x, z, r: 1.0 * scale });
  }
  [
    [-33, -20, 1.15], [-18, -21, 1.0], [8, -22, 1.15], [34.5, -4, 1.0],
    [-34.5, -2.5, 1.05], [34, 17, 1.1], [-10, 22, 1.0], [15, 22, 1.1], [-8, -10, 1.25]
  ].forEach(([x, z, s]) => makeTree(x, z, s, false));
  [
    [-48, 15, 1.4], [-50, -14, 1.6], [-38, -36, 1.3], [-16, -40, 1.5],
    [12, -42, 1.4], [37, -37, 1.5], [50, -18, 1.4], [51, 12, 1.6],
    [38, 38, 1.4], [14, 41, 1.5], [-15, 41, 1.4], [-40, 36, 1.6]
  ].forEach(([x, z, s]) => makeTree(x, z, s, true));

  // --- Snow-capped rocks ---
  const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
  const rockMat = new THREE.MeshLambertMaterial({ color: 0x7b8698 });
  const rockSnowMat = new THREE.MeshLambertMaterial({ color: 0xf6faff });
  [[16, 8, 1], [-13, 6, 1.05], [6, 16, 0.85], [25, 3, 0.95]].forEach(([x, z, s]) => {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.position.set(x, 0.38 * s, z);
    rock.scale.set(s, s * 0.62, s * 0.9);
    rock.rotation.set(0.2, x + z, 0.1);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
    const cap = new THREE.Mesh(rockGeo, rockSnowMat);
    cap.position.set(x, 0.62 * s, z);
    cap.scale.set(s * 0.82, s * 0.26, s * 0.76);
    cap.rotation.set(0.2, x + z, 0.1);
    cap.castShadow = true;
    scene.add(cap);
    obstacles.push({ x, z, r: 0.8 * s });
  });

  // --- Barn ---
  (function buildBarn() {
    const group = new THREE.Group();
    const wallMat = new THREE.MeshLambertMaterial({ color: 0xb64036 });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x4a3f3a });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xf4efe2 });
    const doorMat = new THREE.MeshLambertMaterial({ color: 0x6b3c20 });
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x2c2520 });

    const walls = new THREE.Mesh(new THREE.BoxGeometry(10, 5.5, 8), wallMat);
    walls.position.y = 2.75;
    walls.castShadow = true;
    walls.receiveShadow = true;
    group.add(walls);

    [[-5.02, -4.02], [5.02, -4.02], [-5.02, 4.02], [5.02, 4.02]].forEach(([x, z]) => {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.25, 5.5, 0.25), trimMat);
      trim.position.set(x, 2.75, z);
      group.add(trim);
    });

    const roofAngle = Math.atan2(1.8, 5);
    const roofLen = Math.sqrt(25 + 3.24) + 0.45;
    [-1, 1].forEach((side) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(roofLen, 0.28, 8.9), roofMat);
      panel.position.set(side * 2.5, 6.4, 0);
      panel.rotation.z = -side * roofAngle;
      panel.castShadow = true;
      group.add(panel);
    });

    // Snow settled on the barn roof
    const barnSnowMat = new THREE.MeshLambertMaterial({ color: 0xf4f9ff });
    [-1, 1].forEach((side) => {
      const snowPanel = new THREE.Mesh(new THREE.BoxGeometry(roofLen * 0.96, 0.14, 8.6), barnSnowMat);
      snowPanel.position.set(
        side * (2.5 + Math.sin(roofAngle) * 0.21),
        6.4 + Math.cos(roofAngle) * 0.21,
        0
      );
      snowPanel.rotation.z = -side * roofAngle;
      group.add(snowPanel);
    });

    const gableShape = new THREE.Shape();
    gableShape.moveTo(-5, 0);
    gableShape.lineTo(5, 0);
    gableShape.lineTo(0, 1.8);
    gableShape.closePath();
    const gableGeo = new THREE.ShapeGeometry(gableShape);
    const frontGable = new THREE.Mesh(gableGeo, wallMat);
    frontGable.position.set(0, 5.5, 4.01);
    group.add(frontGable);
    const backGable = new THREE.Mesh(gableGeo, wallMat);
    backGable.position.set(0, 5.5, -4.01);
    backGable.rotation.y = Math.PI;
    group.add(backGable);

    const door = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.4, 0.14), doorMat);
    door.position.set(0, 1.7, 4.06);
    group.add(door);
    [-1.55, 1.55].forEach((x) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.6, 0.16), trimMat);
      side.position.set(x, 1.75, 4.07);
      group.add(side);
    });
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.22, 0.16), trimMat);
    lintel.position.set(0, 3.6, 4.07);
    group.add(lintel);
    [-0.62, 0.62].forEach((rot) => {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.7, 0.1), trimMat);
      plank.position.set(0, 1.7, 4.16);
      plank.rotation.z = rot;
      group.add(plank);
    });

    const loftFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 0.14), trimMat);
    loftFrame.position.set(0, 4.65, 4.04);
    group.add(loftFrame);
    const loftGlass = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.12, 0.16), darkMat);
    loftGlass.position.set(0, 4.65, 4.07);
    group.add(loftGlass);

    // Christmas wreath around the loft window
    const wreathMat = new THREE.MeshLambertMaterial({ color: 0x1c7a3d, emissive: 0x0a3a1a, emissiveIntensity: 0.35 });
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.16, 8, 22), wreathMat);
    wreath.position.set(0, 4.65, 4.19);
    group.add(wreath);
    const berryMat = new THREE.MeshLambertMaterial({ color: 0xd32f2f, emissive: 0x600b0b, emissiveIntensity: 0.5 });
    const berryGeo = new THREE.SphereGeometry(0.09, 7, 5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const berry = new THREE.Mesh(berryGeo, berryMat);
      berry.position.set(Math.cos(a) * 0.78, 4.65 + Math.sin(a) * 0.78, 4.3);
      group.add(berry);
    }
    const bowMat = new THREE.MeshLambertMaterial({ color: 0xd32f2f, emissive: 0x5c0b0b, emissiveIntensity: 0.4 });
    [-0.22, 0.22].forEach((dx) => {
      const bow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), bowMat);
      bow.scale.set(1.25, 0.75, 0.45);
      bow.position.set(dx, 3.9, 4.29);
      bow.rotation.z = dx > 0 ? -0.4 : 0.4;
      group.add(bow);
    });

    // String of colourful Christmas lights along the front gable
    const lightColors = [0xff4d4d, 0xffd166, 0x4dffa6, 0x7fb8ff, 0xff8ad8];
    const lightGeo = new THREE.SphereGeometry(0.13, 7, 5);
    for (let i = 0; i < 12; i++) {
      const lx = -4.8 + i * (9.6 / 11);
      const ly = 5.62 + (1 - Math.abs(lx) / 5.5) * 1.55;
      const bulb = new THREE.Mesh(lightGeo, new THREE.MeshBasicMaterial({ color: lightColors[i % lightColors.length] }));
      bulb.position.set(lx, ly, 4.16);
      group.add(bulb);
    }

    group.position.set(29, 0, -20);
    group.rotation.y = -0.35;
    scene.add(group);
    obstacles.push({ x: 29, z: -20, r: 6.6 });
  })();

  // --- Hay bales near the barn ---
  const hayMat = new THREE.MeshLambertMaterial({ color: 0xd9b24c });
  [[21.5, -14.2, 0], [23.4, -12.8, 0.5], [21.9, -12.2, 0.9]].forEach(([x, z, ry]) => {
    const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.4, 12), hayMat);
    bale.rotation.z = Math.PI / 2;
    bale.rotation.y = ry;
    bale.position.set(x, 0.75, z);
    bale.castShadow = true;
    bale.receiveShadow = true;
    scene.add(bale);
  });
  obstacles.push({ x: 22.3, z: -13.2, r: 2.2 });

  // --- Frozen pond ---
  const pondRim = new THREE.Mesh(
    new THREE.CircleGeometry(5.6, 36),
    new THREE.MeshLambertMaterial({ color: 0xe4eefb })
  );
  pondRim.rotation.x = -Math.PI / 2;
  pondRim.scale.set(1.3, 0.85, 1);
  pondRim.position.set(-27, 0.018, 12);
  pondRim.receiveShadow = true;
  scene.add(pondRim);

  const pondMat = new THREE.MeshPhongMaterial({ color: 0x9ed8f2, shininess: 150, specular: 0xffffff, emissive: 0x0d3554, emissiveIntensity: 0.35 });
  const pond = new THREE.Mesh(new THREE.CircleGeometry(5, 36), pondMat);
  pond.rotation.x = -Math.PI / 2;
  pond.scale.set(1.3, 0.85, 1);
  pond.position.set(-27, 0.03, 12);
  scene.add(pond);

  const lilyMat = new THREE.MeshLambertMaterial({ color: 0xf1f8ff });
  [[-29, 10.5, 0.55], [-25, 13.2, 0.42], [-28.5, 13.4, 0.34]].forEach(([x, z, s]) => {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(1, 12), lilyMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(x, 0.04, z);
    pad.scale.setScalar(s);
    scene.add(pad);
  });
  obstacles.push({ x: -27, z: 12, r: 0, rx: 6.5, rz: 4.25 });

  // --- Snowman & decorative presents ---
  (function buildSnowman() {
    const group = new THREE.Group();
    const snowMat = new THREE.MeshLambertMaterial({ color: 0xf7fbff });
    const coalMat = new THREE.MeshBasicMaterial({ color: 0x15181e });
    const carrotMat = new THREE.MeshLambertMaterial({ color: 0xf28c28 });
    const addBall = (radius, y) => {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 12), snowMat);
      ball.position.y = y;
      ball.castShadow = true;
      ball.receiveShadow = true;
      group.add(ball);
    };
    addBall(0.95, 0.82);
    addBall(0.7, 2.02);
    addBall(0.52, 3.0);

    const coalGeo = new THREE.SphereGeometry(0.065, 6, 5);
    const addCoal = (x, y, z, s) => {
      const coal = new THREE.Mesh(coalGeo, coalMat);
      coal.position.set(x, y, z);
      coal.scale.setScalar(s || 1);
      group.add(coal);
    };
    addCoal(-0.18, 3.14, 0.45, 1.15);
    addCoal(0.18, 3.14, 0.45, 1.15);
    addCoal(-0.22, 2.86, 0.43, 0.8);
    addCoal(0, 2.79, 0.5, 0.9);
    addCoal(0.22, 2.86, 0.43, 0.8);
    [1.72, 1.98, 2.24].forEach((y, i) => addCoal(0, y, 0.62 - Math.abs(i - 1) * 0.06, 1));

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 7), carrotMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 3.0, 0.68);
    group.add(nose);

    const armMat = new THREE.MeshLambertMaterial({ color: 0x5c3b22 });
    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.25, 6), armMat);
      arm.position.set(side * 0.95, 2.22, 0);
      arm.rotation.z = side * 1.05;
      group.add(arm);
    });

    const scarfMat = new THREE.MeshLambertMaterial({ color: 0xc62828 });
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.1, 8, 18), scarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 2.6;
    group.add(scarf);
    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.7, 0.12), scarfMat);
    scarfTail.position.set(0.34, 2.28, 0.42);
    scarfTail.rotation.z = -0.15;
    group.add(scarfTail);

    const hatMat = new THREE.MeshLambertMaterial({ color: 0xc62828 });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xf8f5ef });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.13, 16), trimMat);
    brim.position.y = 3.48;
    group.add(brim);
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.68, 12), hatMat);
    hatCone.position.set(0.05, 3.82, 0);
    hatCone.rotation.z = -0.2;
    group.add(hatCone);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), trimMat);
    pom.position.set(0.28, 4.13, 0);
    group.add(pom);

    group.position.set(-12, 0, 1.5);
    group.rotation.y = 0.25;
    scene.add(group);
    obstacles.push({ x: -12, z: 1.5, r: 1.25 });
  })();

  function makeDecorGift(x, z, size, boxColor, ribbonColor, rotY) {
    const gift = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(size, size * 0.82, size), new THREE.MeshLambertMaterial({ color: boxColor }));
    box.position.y = size * 0.41;
    box.castShadow = true;
    gift.add(box);
    const ribbonMat = new THREE.MeshLambertMaterial({ color: ribbonColor });
    const ribA = new THREE.Mesh(new THREE.BoxGeometry(size * 1.05, size * 0.86, size * 0.2), ribbonMat);
    ribA.position.y = size * 0.41;
    gift.add(ribA);
    const ribB = new THREE.Mesh(new THREE.BoxGeometry(size * 0.2, size * 0.86, size * 1.05), ribbonMat);
    ribB.position.y = size * 0.41;
    gift.add(ribB);
    [-1, 1].forEach((side) => {
      const bow = new THREE.Mesh(new THREE.SphereGeometry(size * 0.15, 7, 5), ribbonMat);
      bow.position.set(side * size * 0.14, size * 0.88, 0);
      bow.scale.set(1.2, 0.75, 0.8);
      gift.add(bow);
    });
    gift.position.set(x, 0, z);
    gift.rotation.y = rotY;
    scene.add(gift);
  }
  makeDecorGift(-9.4, -9.2, 0.95, 0xc62828, 0xffd166, 0.3);
  makeDecorGift(-6.7, -11.3, 0.75, 0x1f7a43, 0xffe27a, -0.4);
  makeDecorGift(-9.9, -11.1, 0.62, 0x2456a6, 0xf1f5ff, 0.8);
  obstacles.push({ x: -8.8, z: -10.6, r: 2.6 });

  function isFreeSpot(x, z, margin) {
    if (Math.abs(x) > COW_BOUNDS.x - margin || Math.abs(z) > COW_BOUNDS.z - margin) return false;
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (o.rx) {
        const dx = (x - o.x) / (o.rx + margin);
        const dz = (z - o.z) / (o.rz + margin);
        if (dx * dx + dz * dz < 1) return false;
      } else {
        const dx = x - o.x;
        const dz = z - o.z;
        const rr = o.r + margin;
        if (dx * dx + dz * dz < rr * rr) return false;
      }
    }
    return true;
  }

  function canCowStand(x, z) {
    if (Math.abs(x) > COW_BOUNDS.x || Math.abs(z) > COW_BOUNDS.z) return false;
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (o.rx) {
        const dx = (x - o.x) / (o.rx + 0.9);
        const dz = (z - o.z) / (o.rz + 0.9);
        if (dx * dx + dz * dz < 1) return false;
      } else {
        const dx = x - o.x;
        const dz = z - o.z;
        const rr = o.r + 0.9;
        if (dx * dx + dz * dz < rr * rr) return false;
      }
    }
    return true;
  }

  // --- Snow mounds & holly bushes ---
  const snowMoundGeo = new THREE.SphereGeometry(1, 10, 7);
  const snowMoundMat = new THREE.MeshLambertMaterial({ color: 0xf1f7ff });
  for (let i = 0; i < 24; i++) {
    let x = 0;
    let z = 0;
    for (let tries = 0; tries < 30; tries++) {
      x = (Math.random() * 2 - 1) * 35;
      z = (Math.random() * 2 - 1) * 23;
      if (isFreeSpot(x, z, 1)) break;
    }
    const mound = new THREE.Mesh(snowMoundGeo, snowMoundMat);
    mound.position.set(x, -0.06, z);
    mound.scale.set(0.55 + Math.random() * 0.7, 0.16 + Math.random() * 0.14, 0.45 + Math.random() * 0.55);
    mound.receiveShadow = true;
    scene.add(mound);
  }

  const hollyGeo = new THREE.IcosahedronGeometry(0.42, 1);
  const hollyMat = new THREE.MeshLambertMaterial({ color: 0x1c6b3a });
  const hollyBerryGeo = new THREE.SphereGeometry(0.075, 6, 5);
  const hollyBerryMat = new THREE.MeshLambertMaterial({ color: 0xd32f2f, emissive: 0x5c0b0b, emissiveIntensity: 0.45 });
  for (let i = 0; i < 16; i++) {
    let x = 0;
    let z = 0;
    for (let tries = 0; tries < 30; tries++) {
      x = (Math.random() * 2 - 1) * 34;
      z = (Math.random() * 2 - 1) * 22;
      if (isFreeSpot(x, z, 1)) break;
    }
    const bush = new THREE.Group();
    [[-0.25, 0.28, 0, 0.9], [0.26, 0.24, 0.08, 0.75], [0.02, 0.44, -0.05, 0.7]].forEach(([bx, by, bz, bs]) => {
      const leaf = new THREE.Mesh(hollyGeo, hollyMat);
      leaf.position.set(bx, by, bz);
      leaf.scale.setScalar(bs);
      leaf.castShadow = true;
      bush.add(leaf);
    });
    for (let b = 0; b < 4; b++) {
      const ang = (b / 4) * Math.PI * 2 + i;
      const berry = new THREE.Mesh(hollyBerryGeo, hollyBerryMat);
      berry.position.set(Math.cos(ang) * 0.26, 0.4 + (b % 2) * 0.12, Math.sin(ang) * 0.26);
      bush.add(berry);
    }
    bush.position.set(x, 0, z);
    bush.rotation.y = i * 1.3;
    scene.add(bush);
  }

  // --- Collectible magical presents ---
  const giftBoxGeo = new THREE.BoxGeometry(0.72, 0.6, 0.72);
  const giftRibbonLongGeo = new THREE.BoxGeometry(0.78, 0.64, 0.16);
  const giftRibbonWideGeo = new THREE.BoxGeometry(0.16, 0.64, 0.78);
  const giftBowGeo = new THREE.SphereGeometry(0.14, 8, 6);
  const tuftHaloGeo = new THREE.CircleGeometry(0.95, 20);
  const giftMats = {
    red: new THREE.MeshLambertMaterial({ color: 0xd93a3a, emissive: 0x5a0c0c, emissiveIntensity: 0.55 }),
    green: new THREE.MeshLambertMaterial({ color: 0x2fa35f, emissive: 0x0a3d20, emissiveIntensity: 0.55 }),
    gold: new THREE.MeshLambertMaterial({ color: 0xffd24a, emissive: 0x8a5200, emissiveIntensity: 0.8 }),
    ribbonGold: new THREE.MeshLambertMaterial({ color: 0xffe27a, emissive: 0x9a6b00, emissiveIntensity: 0.65 }),
    ribbonRed: new THREE.MeshLambertMaterial({ color: 0xe53935, emissive: 0x6e0d0d, emissiveIntensity: 0.65 }),
    haloGreen: new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.3, depthWrite: false }),
    haloGold: new THREE.MeshBasicMaterial({ color: 0xffe57a, transparent: true, opacity: 0.34, depthWrite: false })
  };

  function setTuftType(tuftGroup, golden, variantRed) {
    const isRed = variantRed === undefined ? Math.random() < 0.5 : !!variantRed;
    const boxMat = golden ? giftMats.gold : (isRed ? giftMats.red : giftMats.green);
    const ribbonMat = golden ? giftMats.ribbonRed : giftMats.ribbonGold;
    tuftGroup.userData.golden = golden;
    tuftGroup.userData.variantRed = isRed;
    tuftGroup.userData.boxes.forEach((mesh) => { mesh.material = boxMat; });
    tuftGroup.userData.ribbons.forEach((mesh) => { mesh.material = ribbonMat; });
    tuftGroup.userData.bows.forEach((mesh) => { mesh.material = ribbonMat; });
    tuftGroup.userData.halo.material = golden ? giftMats.haloGold : giftMats.haloGreen;
    tuftGroup.scale.setScalar(golden ? 1.14 : 1);
  }

  function makeTuft(golden) {
    const group = new THREE.Group();
    const boxMat = golden ? giftMats.gold : giftMats.red;
    const ribbonMat = golden ? giftMats.ribbonRed : giftMats.ribbonGold;
    const box = new THREE.Mesh(giftBoxGeo, boxMat);
    box.position.y = 0.42;
    box.castShadow = true;
    group.add(box);
    const ribbonA = new THREE.Mesh(giftRibbonLongGeo, ribbonMat);
    ribbonA.position.y = 0.42;
    group.add(ribbonA);
    const ribbonB = new THREE.Mesh(giftRibbonWideGeo, ribbonMat);
    ribbonB.position.y = 0.42;
    group.add(ribbonB);
    const bows = [];
    [-0.13, 0.13].forEach((x) => {
      const bow = new THREE.Mesh(giftBowGeo, ribbonMat);
      bow.position.set(x, 0.8, 0);
      bow.scale.set(1, 0.7, 0.8);
      group.add(bow);
      bows.push(bow);
    });
    const knot = new THREE.Mesh(giftBowGeo, ribbonMat);
    knot.position.set(0, 0.82, 0);
    knot.scale.setScalar(0.6);
    group.add(knot);
    bows.push(knot);
    const halo = new THREE.Mesh(tuftHaloGeo, golden ? giftMats.haloGold : giftMats.haloGreen);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.035;
    group.add(halo);
    group.userData = { golden, variantRed: true, boxes: [box], ribbons: [ribbonA, ribbonB], bows, halo };
    group.scale.setScalar(golden ? 1.14 : 1);
    return group;
  }

  for (let i = 0; i < COW_TUFT_COUNT; i++) {
    const mesh = makeTuft(false);
    scene.add(mesh);
    tufts.push({ mesh, phase: Math.random() * Math.PI * 2 });
  }

  function findFreeTuftSpot(minDistFromCow, ignoreMesh) {
    for (let tries = 0; tries < 90; tries++) {
      const x = (Math.random() * 2 - 1) * (COW_BOUNDS.x - 4);
      const z = (Math.random() * 2 - 1) * (COW_BOUNDS.z - 4);
      if (!isFreeSpot(x, z, 1.5)) continue;
      if (minDistFromCow > 0) {
        const dcx = x - cowX;
        const dcz = z - cowZ;
        if (dcx * dcx + dcz * dcz < minDistFromCow * minDistFromCow) continue;
      }
      let closeToTuft = false;
      for (let j = 0; j < tufts.length; j++) {
        const other = tufts[j].mesh;
        if (other === ignoreMesh) continue;
        const ox = other.position.x - x;
        const oz = other.position.z - z;
        if (ox * ox + oz * oz < 16) {
          closeToTuft = true;
          break;
        }
      }
      if (closeToTuft) continue;
      return { x, z };
    }
    for (let tries = 0; tries < 40; tries++) {
      const x = (Math.random() * 2 - 1) * (COW_BOUNDS.x - 4);
      const z = (Math.random() * 2 - 1) * (COW_BOUNDS.z - 4);
      if (isFreeSpot(x, z, 1.5)) return { x, z };
    }
    return { x: 0, z: -6 };
  }

  function respawnTuft(tuft, minDistFromCow) {
    const spot = findFreeTuftSpot(minDistFromCow, tuft.mesh);
    tuft.mesh.position.set(spot.x, 0, spot.z);
    tuft.phase = Math.random() * Math.PI * 2;
    setTuftType(tuft.mesh, Math.random() < 0.18, Math.random() < 0.5);
    tuft.mesh.visible = true;
  }

  // --- Build Bella the cow ---
  (function buildCow() {
    const cow = new THREE.Group();
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf7f2e6 });
    const blackMat = new THREE.MeshLambertMaterial({ color: 0x24242c });
    const pinkMat = new THREE.MeshLambertMaterial({ color: 0xf4a6b8 });
    const hornMat = new THREE.MeshLambertMaterial({ color: 0xf1dfae });
    const hoofMat = new THREE.MeshLambertMaterial({ color: 0x2c2620 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(1.05, 16, 12), whiteMat);
    body.scale.set(1.0, 1.0, 1.5);
    body.position.y = 2.1;
    body.castShadow = true;
    body.receiveShadow = true;
    cow.add(body);

    const spotGeo = new THREE.SphereGeometry(0.5, 9, 7);
    const addSpot = (x, y, z, sx, sy, sz, parent) => {
      const spot = new THREE.Mesh(spotGeo, blackMat);
      spot.position.set(x, y, z);
      spot.scale.set(sx, sy, sz);
      parent.add(spot);
    };
    addSpot(-1.0, 2.15, 0.2, 0.22, 0.95, 1.35, cow);
    addSpot(-0.94, 2.1, 0.72, 0.16, 0.62, 0.72, cow);
    addSpot(1.02, 2.2, -0.4, 0.22, 0.88, 1.2, cow);
    addSpot(0.91, 1.9, 0.75, 0.16, 0.55, 0.7, cow);
    addSpot(0.1, 3.1, 0.35, 0.95, 0.15, 1.15, cow);
    addSpot(-0.35, 2.91, -0.8, 0.55, 0.14, 0.7, cow);

    const neck = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 10), whiteMat);
    neck.scale.set(0.9, 0.85, 1.15);
    neck.position.set(0, 2.7, -1.45);
    neck.castShadow = true;
    cow.add(neck);

    const head = new THREE.Group();
    head.position.set(0, 2.82, -1.78);
    cow.add(head);

    const headBall = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 11), whiteMat);
    headBall.scale.set(0.95, 0.95, 1.0);
    headBall.castShadow = true;
    head.add(headBall);
    addSpot(0.55, 0.1, 0.02, 0.14, 0.55, 0.75, head);

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 9), pinkMat);
    snout.scale.set(1.0, 0.68, 0.72);
    snout.position.set(0, -0.16, -0.62);
    head.add(snout);

    const nostrilGeo = new THREE.SphereGeometry(0.07, 6, 5);
    [-0.19, 0.19].forEach((x) => {
      const nostril = new THREE.Mesh(nostrilGeo, blackMat);
      nostril.position.set(x, -0.12, -0.97);
      nostril.scale.set(1, 0.8, 0.6);
      head.add(nostril);
    });

    const eyeGeo = new THREE.SphereGeometry(0.11, 8, 6);
    const glintGeo = new THREE.SphereGeometry(0.035, 5, 4);
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(eyeGeo, blackMat);
      eye.position.set(side * 0.29, 0.18, -0.52);
      head.add(eye);
      const glint = new THREE.Mesh(glintGeo, glintMat);
      glint.position.set(side * 0.27, 0.22, -0.6);
      head.add(glint);
    });

    const ears = [];
    const earGeo = new THREE.SphereGeometry(0.25, 8, 6);
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(earGeo, whiteMat);
      ear.scale.set(0.95, 0.35, 0.65);
      ear.position.set(side * 0.62, 0.32, 0.02);
      ear.rotation.z = side * 0.35;
      head.add(ear);
      const inner = new THREE.Mesh(earGeo, pinkMat);
      inner.scale.set(0.72, 0.55, 0.55);
      inner.position.set(side * 0.66, 0.32, -0.04);
      inner.rotation.z = side * 0.35;
      head.add(inner);
      ears.push(ear);
    });

    const hornGeo = new THREE.ConeGeometry(0.11, 0.42, 6);
    [-1, 1].forEach((side) => {
      const horn = new THREE.Mesh(hornGeo, hornMat);
      horn.position.set(side * 0.3, 0.6, -0.08);
      horn.rotation.z = -side * 0.22;
      head.add(horn);
    });

    // Santa hat perched between the horns
    const hatGroup = new THREE.Group();
    const hatRedMat = new THREE.MeshLambertMaterial({ color: 0xc62828, emissive: 0x3d0707, emissiveIntensity: 0.35 });
    const hatTrimMat = new THREE.MeshLambertMaterial({ color: 0xfbfdff });
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.46, 0.14, 16), hatTrimMat);
    hatGroup.add(hatBrim);
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.82, 14), hatRedMat);
    hatCone.position.y = 0.46;
    hatCone.castShadow = true;
    hatGroup.add(hatCone);
    const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), hatTrimMat);
    hatPom.position.set(0.2, 0.9, 0.02);
    hatGroup.add(hatPom);
    hatGroup.position.set(0, 0.6, 0.06);
    hatGroup.rotation.set(-0.08, 0, 0.24);
    head.add(hatGroup);

    const mouthGrass = new THREE.Group();
    const mouthBladeMats = [
      new THREE.MeshLambertMaterial({ color: 0xf25c54, emissive: 0x5a0c0c, emissiveIntensity: 0.5 }),
      new THREE.MeshLambertMaterial({ color: 0xfff6e8, emissive: 0x6b5c45, emissiveIntensity: 0.3 })
    ];
    const mouthBladeGeo = new THREE.ConeGeometry(0.05, 0.45, 4);
    [-0.08, 0.03, 0.1].forEach((x, i) => {
      const blade = new THREE.Mesh(mouthBladeGeo, mouthBladeMats[i % 2]);
      blade.position.set(x, -0.31, -0.92);
      blade.rotation.z = (i - 1) * 0.35;
      blade.rotation.x = -0.4;
      mouthGrass.add(blade);
    });
    mouthGrass.visible = false;
    head.add(mouthGrass);

    const tail = new THREE.Group();
    tail.position.set(0, 2.55, 1.48);
    cow.add(tail);
    const tailStick = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 1.25, 6), whiteMat);
    tailStick.position.y = -0.55;
    tail.add(tailStick);
    const tailTuft = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), blackMat);
    tailTuft.scale.set(0.75, 1.25, 0.75);
    tailTuft.position.y = -1.22;
    tail.add(tailTuft);
    tail.rotation.x = -0.4;

    const legs = [];
    const legGeo = new THREE.CylinderGeometry(0.17, 0.15, 1.25, 8);
    const hoofGeo = new THREE.BoxGeometry(0.38, 0.2, 0.44);
    [[-0.58, -0.85, 0], [0.58, -0.85, Math.PI], [-0.58, 0.82, Math.PI], [0.58, 0.82, 0]].forEach(([x, z, phase]) => {
      const leg = new THREE.Group();
      leg.position.set(x, 1.45, z);
      const upper = new THREE.Mesh(legGeo, whiteMat);
      upper.position.y = -0.62;
      upper.castShadow = true;
      leg.add(upper);
      const hoof = new THREE.Mesh(hoofGeo, hoofMat);
      hoof.position.y = -1.35;
      leg.add(hoof);
      leg.userData.phase = phase;
      cow.add(leg);
      legs.push(leg);
    });

    const udder = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), pinkMat);
    udder.scale.set(1.25, 0.85, 1.0);
    udder.position.set(0, 1.28, 0.7);
    cow.add(udder);

    cow.position.set(cowX, 0, cowZ);
    cow.rotation.y = cowYaw;
    scene.add(cow);
    cowModel = cow;
    cowRefs = { legs, head, tail, ears, mouthGrass };
  })();

  // --- Audio (small WebAudio synth, no assets) ---
  let audioCtx = null;
  let soundEnabled = true;
  try { soundEnabled = localStorage.getItem(COW_SOUND_KEY) !== 'off'; } catch (err) { /* default on */ }

  function updateSoundButton() {
    if (!soundBtn) return;
    soundBtn.innerHTML = soundEnabled ? '🔊 <span>Sound</span>' : '🔇 <span>Muted</span>';
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  }
  updateSoundButton();

  function ensureAudio() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (err) { /* audio is optional */ }
  }

  function playTone(freq, duration, type, gain, slideTo) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      amp.gain.setValueAtTime(gain || 0.03, now);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(amp).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (err) { /* audio is optional */ }
  }

  function playMooSound() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const sub = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const amp = audioCtx.createGain();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700, now);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.linearRampToValueAtTime(210, now + 0.12);
      osc.frequency.linearRampToValueAtTime(105, now + 0.72);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(77, now);
      sub.frequency.linearRampToValueAtTime(53, now + 0.72);
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(0.075, now + 0.06);
      amp.gain.setValueAtTime(0.065, now + 0.45);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      osc.connect(filter);
      sub.connect(filter);
      filter.connect(amp).connect(audioCtx.destination);
      osc.start(now);
      sub.start(now);
      osc.stop(now + 0.85);
      sub.stop(now + 0.85);
    } catch (err) { /* audio is optional */ }
  }

  function playMunchSound(golden) {
    const notes = golden ? [880, 1175, 1568] : [740, 988];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.12, 'triangle', golden ? 0.028 : 0.022, freq * 1.08), i * 70);
    });
  }

  function playStartJingle() {
    // "Jingle Bells" opening phrase
    const melody = [
      [659, 0], [659, 150], [659, 300],
      [659, 520], [659, 670], [659, 820],
      [659, 1040], [784, 1190], [523, 1340], [587, 1490], [659, 1640]
    ];
    melody.forEach(([freq, delay]) => {
      setTimeout(() => playTone(freq, 0.14, 'triangle', 0.024, freq * 1.01), delay);
    });
  }

  function playEndJingle() {
    const melody = [
      [784, 0], [659, 160], [587, 320], [523, 480], [392, 660]
    ];
    melody.forEach(([freq, delay]) => {
      setTimeout(() => playTone(freq, 0.24, 'triangle', 0.026), delay);
    });
  }

  // --- HUD & overlays ---
  function updateScoreHud() {
    if (scoreEl) scoreEl.textContent = String(Math.floor(score));
  }

  function updateComboHud() {
    if (comboEl) comboEl.textContent = 'x' + combo;
    if (comboBox) comboBox.classList.toggle('combo-hot', combo > 1);
  }

  function updateTimeHud() {
    const secs = Math.max(0, Math.ceil(timeLeft));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    if (timeEl) timeEl.textContent = m + ':' + String(s).padStart(2, '0');
    if (timeBox) timeBox.classList.toggle('urgent', state === 'playing' && timeLeft <= 10 && timeLeft > 0);
  }

  function updateMooHud() {
    if (!mooEl) return;
    let label = 'Ready';
    let cooling = false;
    if (mooBoostTimer > 0) {
      label = 'Boost';
    } else if (mooCooldown > 0) {
      label = Math.ceil(mooCooldown) + 's';
      cooling = true;
    }
    mooEl.textContent = label;
    if (mooBox) mooBox.classList.toggle('cooling', cooling);
  }

  function updatePauseButton() {
    if (!pauseBtn) return;
    const active = state === 'playing' || state === 'paused';
    pauseBtn.disabled = !active;
    pauseBtn.innerHTML = state === 'paused' ? '▶ <span>Resume</span>' : '⏸ <span>Pause</span>';
  }

  function showToast(text, toneClass) {
    const toast = document.createElement('div');
    toast.className = 'game-toast' + (toneClass ? ' ' + toneClass : '');
    toast.textContent = text;
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 1400);
  }

  function showOverlay(el, visible) {
    if (el) el.style.display = visible ? 'flex' : 'none';
  }

  // --- Festive confetti particles, shockwaves & gift pickups ---
  const particleGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
  const particleMats = [0xff5a5a, 0x59d98c, 0xffe26b, 0x8fc9ff].map((color) => new THREE.MeshBasicMaterial({ color }));
  const particleRedMat = particleMats[0];
  const particleGreenMat = particleMats[1];
  const particleGoldMat = particleMats[2];

  function spawnBurst(x, z, golden, count) {
    const total = count || 8;
    for (let i = 0; i < total; i++) {
      const mat = golden
        ? (i % 3 === 1 ? particleMats[3] : particleGoldMat)
        : [particleRedMat, particleGreenMat, particleGoldMat][i % 3];
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.position.set(x + (Math.random() - 0.5) * 0.5, 0.8 + Math.random() * 0.4, z + (Math.random() - 0.5) * 0.5);
      mesh.scale.setScalar(0.6 + Math.random() * 0.8);
      scene.add(mesh);
      particles.push({
        mesh,
        vx: (Math.random() - 0.5) * 5,
        vy: 2.5 + Math.random() * 3.5,
        vz: (Math.random() - 0.5) * 5,
        life: 0.65 + Math.random() * 0.25,
        maxLife: 0.9
      });
    }
  }

  function updateParticles(dtSec) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dtSec;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles.splice(i, 1);
        continue;
      }
      p.vy -= 11 * dtSec;
      p.mesh.position.x += p.vx * dtSec;
      p.mesh.position.y += p.vy * dtSec;
      p.mesh.position.z += p.vz * dtSec;
      p.mesh.rotation.x += dtSec * 6;
      p.mesh.rotation.y += dtSec * 5;
      const s = Math.max(0.05, p.life / p.maxLife);
      p.mesh.scale.setScalar(s * 1.2);
    }
  }

  const shockGeo = new THREE.RingGeometry(0.5, 0.72, 40);

  function spawnMooRing() {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe57a,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ring = new THREE.Mesh(shockGeo, mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(cowX, 0.12, cowZ);
    scene.add(ring);
    shockwaves.push({ mesh: ring, age: 0, max: 0.65 });
  }

  function updateShockwaves(dtSec) {
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const wave = shockwaves[i];
      wave.age += dtSec;
      if (wave.age >= wave.max) {
        scene.remove(wave.mesh);
        wave.mesh.material.dispose();
        shockwaves.splice(i, 1);
        continue;
      }
      const t = wave.age / wave.max;
      wave.mesh.scale.setScalar(1 + t * 7);
      wave.mesh.material.opacity = 0.8 * (1 - t);
    }
  }

  function updateSnow(dtSec) {
    for (let i = 0; i < SNOW_COUNT; i++) {
      const ix = i * 3;
      snowPositions[ix + 1] -= snowSpeeds[i] * dtSec;
      snowPositions[ix] += Math.sin(elapsed * 0.8 + i * 1.7) * 0.45 * dtSec;
      snowPositions[ix + 2] += Math.cos(elapsed * 0.6 + i * 0.9) * 0.25 * dtSec;
      if (snowPositions[ix + 1] < 0) {
        snowPositions[ix + 1] = 26;
        snowPositions[ix] = (Math.random() * 2 - 1) * 56;
        snowPositions[ix + 2] = (Math.random() * 2 - 1) * 46;
      }
      if (snowPositions[ix] > 56) snowPositions[ix] = -56;
      else if (snowPositions[ix] < -56) snowPositions[ix] = 56;
      if (snowPositions[ix + 2] > 46) snowPositions[ix + 2] = -46;
      else if (snowPositions[ix + 2] < -46) snowPositions[ix + 2] = 46;
    }
    snowGeo.attributes.position.needsUpdate = true;
  }

  function updateScenery(dtSec, clock) {
    clouds.forEach((cloud) => {
      cloud.position.x += cloud.userData.speed * dtSec;
      if (cloud.position.x > 85) cloud.position.x = -85;
    });
    tufts.forEach((tuft) => {
      const mesh = tuft.mesh;
      mesh.rotation.y += dtSec * 0.6;
      mesh.position.y = Math.sin(clock * 2.2 + tuft.phase) * 0.07;
      const halo = mesh.userData.halo;
      if (halo) halo.scale.setScalar(1 + Math.sin(clock * 3 + tuft.phase) * 0.12);
    });
  }

  function updateCowAnimation(dtSec, step, now, boosting) {
    if (!cowModel || !cowRefs) return;
    const moving = Math.abs(step) > 0.0001;
    const direction = step < 0 ? -1 : 1;
    walkPhase += dtSec * (moving ? 9.5 : 1.6);
    cowRefs.legs.forEach((leg) => {
      const phase = leg.userData.phase || 0;
      const swing = moving
        ? Math.sin(walkPhase + phase) * 0.55 * direction
        : Math.sin(walkPhase * 0.7 + phase) * 0.015;
      leg.rotation.x = swing;
    });
    cowModel.position.y = moving ? Math.abs(Math.sin(walkPhase)) * 0.07 : Math.sin(now / 700) * 0.025;
    if (cowRefs.head) {
      cowRefs.head.rotation.x = (boosting ? -0.18 : (moving ? -0.06 : 0)) + Math.sin(walkPhase * 2) * (moving ? 0.03 : 0.015);
      cowRefs.head.rotation.y = Math.sin(now / 1900) * 0.07;
    }
    if (cowRefs.tail) {
      cowRefs.tail.rotation.z = Math.sin(now / 380) * 0.3;
      cowRefs.tail.rotation.x = -0.4 + Math.sin(now / 650) * 0.08;
    }
    if (cowRefs.ears) {
      cowRefs.ears.forEach((ear, i) => {
        ear.rotation.z = (i === 0 ? -1 : 1) * 0.35 + Math.sin(now / 850 + i) * 0.06;
      });
    }
    if (cowRefs.mouthGrass) {
      cowRefs.mouthGrass.visible = mouthGrassTimer > 0;
      if (mouthGrassTimer > 0) mouthGrassTimer = Math.max(0, mouthGrassTimer - dtSec);
    }
  }

  // --- Gameplay ---
  function eatTuft(tuft) {
    const golden = !!tuft.mesh.userData.golden;
    const base = golden ? 25 : 10;
    combo = comboTimer > 0 ? Math.min(5, combo + 1) : 1;
    comboTimer = COW_COMBO_WINDOW;
    topCombo = Math.max(topCombo, combo);
    const gained = base * combo;
    score += gained;
    grassEaten++;
    updateScoreHud();
    updateComboHud();
    spawnBurst(tuft.mesh.position.x, tuft.mesh.position.z, golden, golden ? 14 : 8);
    showToast('+' + gained + (combo > 1 ? '  x' + combo : ''), golden ? 'toast-gold' : 'toast-green');
    mouthGrassTimer = 1.0;
    playMunchSound(golden);
    respawnTuft(tuft, 8);
  }

  function doMoo() {
    if (state !== 'playing' || destroyed) return;
    if (mooCooldown > 0) {
      playTone(170, 0.1, 'sine', 0.018, 125);
      return;
    }
    ensureAudio();
    mooCooldown = COW_MOO_COOLDOWN;
    mooBoostTimer = COW_MOO_BOOST_TIME;
    spawnMooRing();
    showToast('Jingle boost! 🔔', 'toast-gold');
    playMooSound();
    [1175, 1568, 1175].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.16, 'triangle', 0.02, freq * 1.04), i * 90);
    });
    updateMooHud();
  }

  function updatePlaying(dtSec, now) {
    timeLeft -= dtSec;
    if (timeLeft <= 0) {
      timeLeft = 0;
      updateTimeHud();
      endRun();
      return;
    }

    if (mooCooldown > 0) mooCooldown = Math.max(0, mooCooldown - dtSec);
    if (mooBoostTimer > 0) mooBoostTimer = Math.max(0, mooBoostTimer - dtSec);

    const turn = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    cowYaw += turn * 2.2 * dtSec;

    const moveInput = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0);
    const boosting = mooBoostTimer > 0;
    const speed = 7.0 * (boosting ? 1.55 : 1) * (moveInput < 0 ? 0.55 : 1);
    const step = moveInput * speed * dtSec;
    if (moveInput !== 0) {
      const fx = -Math.sin(cowYaw);
      const fz = -Math.cos(cowYaw);
      const nextX = cowX + fx * step;
      const nextZ = cowZ + fz * step;
      if (canCowStand(nextX, cowZ)) cowX = nextX;
      if (canCowStand(cowX, nextZ)) cowZ = nextZ;
    }

    cowModel.position.x = cowX;
    cowModel.position.z = cowZ;
    cowModel.rotation.y = cowYaw;
    updateCowAnimation(dtSec, step, now, boosting);

    if (comboTimer > 0) {
      comboTimer -= dtSec;
      if (comboTimer <= 0) {
        comboTimer = 0;
        if (combo !== 1) {
          combo = 1;
          updateComboHud();
        }
      }
    }

    for (let i = 0; i < tufts.length; i++) {
      const t = tufts[i];
      const dx = t.mesh.position.x - cowX;
      const dz = t.mesh.position.z - cowZ;
      if (dx * dx + dz * dz < 1.9 * 1.9) eatTuft(t);
    }

    updateTimeHud();
    updateMooHud();
  }

  function resetRun() {
    while (particles.length) {
      const p = particles.pop();
      scene.remove(p.mesh);
    }
    while (shockwaves.length) {
      const w = shockwaves.pop();
      scene.remove(w.mesh);
      w.mesh.material.dispose();
    }
    score = 0;
    grassEaten = 0;
    combo = 1;
    comboTimer = 0;
    topCombo = 1;
    timeLeft = COW_RUN_SECONDS;
    mooCooldown = 0;
    mooBoostTimer = 0;
    mouthGrassTimer = 0;
    cowX = COW_START.x;
    cowZ = COW_START.z;
    cowYaw = 0;
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
    cowModel.position.set(cowX, 0, cowZ);
    cowModel.rotation.set(0, cowYaw, 0);
    if (cowRefs && cowRefs.mouthGrass) cowRefs.mouthGrass.visible = false;
    tufts.forEach((tuft) => respawnTuft(tuft, 5));
    updateScoreHud();
    updateComboHud();
    updateMooHud();
    updateTimeHud();
    if (bestEl) bestEl.textContent = String(getCowBestScore());
    updateCamera(1, true);
  }

  function startRun() {
    if (destroyed) return;
    ensureAudio();
    if (state === 'playing') return;
    resetRun();
    state = 'playing';
    showOverlay(startEl, false);
    showOverlay(pausedEl, false);
    showOverlay(gameOverEl, false);
    updatePauseButton();
    updateMooHud();
    updateTimeHud();
    lastFrame = 0;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = requestAnimationFrame(animate);
    playStartJingle();
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId);
      gameLoopId = null;
    }
    showOverlay(pausedEl, true);
    updatePauseButton();
  }

  function resumeGame() {
    if (state !== 'paused') return;
    ensureAudio();
    state = 'playing';
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
    showOverlay(pausedEl, false);
    updatePauseButton();
    lastFrame = 0;
    if (gameLoopId) cancelAnimationFrame(gameLoopId);
    gameLoopId = requestAnimationFrame(animate);
  }

  function endRun() {
    if (state !== 'playing') return;
    state = 'over';
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
    const finalScore = Math.floor(score);
    const best = getCowBestScore();
    if (finalScore > best) {
      try { localStorage.setItem(COW_BEST_KEY, String(finalScore)); } catch (err) { /* storage may be unavailable */ }
    }
    const shownBest = Math.max(best, finalScore);
    if (bestEl) bestEl.textContent = String(shownBest);
    if (finalScoreEl) finalScoreEl.textContent = String(finalScore);
    if (finalBestEl) finalBestEl.textContent = String(shownBest);
    if (finalGrassEl) finalGrassEl.textContent = String(grassEaten);
    if (finalComboEl) finalComboEl.textContent = 'x' + topCombo;
    if (timeEl) timeEl.textContent = '0:00';
    if (timeBox) timeBox.classList.remove('urgent');
    showOverlay(gameOverEl, true);
    updatePauseButton();
    playEndJingle();
  }

  // --- Input ---
  function gameIsFocused() {
    if (!gameWin) return true;
    return !gameWin.classList.contains('minimized') && Number(gameWin.style.zIndex) === zTop;
  }

  const onKeyDown = (event) => {
    const target = event.target;
    const targetTag = target && target.tagName;
    const typing = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT' ||
      (target && target.isContentEditable);
    if (typing) return;

    if ((event.key === 'p' || event.key === 'P') && gameIsFocused()) {
      if (state === 'playing' || state === 'paused') {
        event.preventDefault();
        if (state === 'playing') pauseGame(); else resumeGame();
      }
      return;
    }

    if (!gameIsFocused()) return;

    if ((event.key === 'Enter' || event.key === ' ') && (state === 'menu' || state === 'over')) {
      if (target && target.closest && target.closest('button, a')) return;
      event.preventDefault();
      startRun();
      return;
    }

    if (state !== 'playing') return;

    if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') {
      keys.forward = true;
      event.preventDefault();
    } else if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') {
      keys.backward = true;
      event.preventDefault();
    } else if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
      keys.left = true;
      event.preventDefault();
    } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
      keys.right = true;
      event.preventDefault();
    } else if (event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      if (!event.repeat) doMoo();
    }
  };

  const onKeyUp = (event) => {
    if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') keys.forward = false;
    else if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') keys.backward = false;
    else if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') keys.left = false;
    else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') keys.right = false;
  };

  const onWindowBlur = () => {
    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);

  const onVisibilityChange = () => {
    if (document.hidden) pauseGame();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const onOutsidePointerDown = (event) => {
    if (state !== 'playing') return;
    if (gameWin && gameWin.contains(event.target)) return;
    pauseGame();
  };
  document.addEventListener('pointerdown', onOutsidePointerDown, true);

  function bindHold(button, key) {
    if (!button) return;
    let pressed = false;
    const press = (event) => {
      if (state !== 'playing') return;
      event.preventDefault();
      event.stopPropagation();
      pressed = true;
      keys[key] = true;
      ensureAudio();
      if (button.setPointerCapture) {
        try { button.setPointerCapture(event.pointerId); } catch (err) { /* not fatal */ }
      }
    };
    const release = () => {
      if (!pressed) return;
      pressed = false;
      keys[key] = false;
    };
    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('pointerleave', release);
  }

  bindHold(touchUp, 'forward');
  bindHold(touchDown, 'backward');
  bindHold(touchLeft, 'left');
  bindHold(touchRight, 'right');
  if (touchMoo) {
    touchMoo.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      event.stopPropagation();
      doMoo();
    });
  }

  // --- UI buttons ---
  if (startBtn) startBtn.addEventListener('click', startRun);
  if (restartBtn) restartBtn.addEventListener('click', startRun);
  if (resumeBtn) resumeBtn.addEventListener('click', resumeGame);
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      if (state === 'playing') pauseGame();
      else if (state === 'paused') resumeGame();
    });
  }
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(COW_SOUND_KEY, soundEnabled ? 'on' : 'off'); } catch (err) { /* storage may be unavailable */ }
      if (soundEnabled) {
        ensureAudio();
        playTone(760, 0.1, 'sine', 0.03, 980);
      }
      updateSoundButton();
    });
  }

  // --- Camera ---
  const camDesired = new THREE.Vector3();

  function updateCamera(dtSec, snap) {
    camDesired.set(cowX + Math.sin(cowYaw) * 10.5, 6.6, cowZ + Math.cos(cowYaw) * 10.5);
    const t = snap ? 1 : Math.min(1, dtSec * 4.2);
    camera.position.lerp(camDesired, t);
    const lookX = cowX - Math.sin(cowYaw) * 1.5;
    const lookZ = cowZ - Math.cos(cowYaw) * 1.5;
    camera.lookAt(lookX, 2.0, lookZ);
  }

  // --- Animation loop ---
  function animate(now) {
    if (destroyed) return;
    gameLoopId = requestAnimationFrame(animate);

    const dtSec = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 1 / 60;
    lastFrame = now;
    elapsed += dtSec;

    updateScenery(dtSec, elapsed);
    updateSnow(dtSec);
    updateParticles(dtSec);
    updateShockwaves(dtSec);

    if (state === 'playing') {
      updatePlaying(dtSec, now);
    } else {
      updateCowAnimation(dtSec, 0, now, false);
      cowModel.position.x = cowX;
      cowModel.position.z = cowZ;
      cowModel.rotation.y = cowYaw;
    }

    updateCamera(dtSec, false);
    renderer.render(scene, camera);
  }

  // --- Resize ---
  const resize = () => {
    if (destroyed) return;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  };

  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (resizeObserver) resizeObserver.observe(container);
  window.addEventListener('resize', resize);

  function disposeObject(object) {
    if (!object) return;
    object.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      const materials = Array.isArray(child.material) ? child.material : (child.material ? [child.material] : []);
      materials.forEach((material) => {
        if (material.map) material.map.dispose();
        material.dispose();
      });
    });
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    state = 'over';
    if (gameLoopId) {
      cancelAnimationFrame(gameLoopId);
      gameLoopId = null;
    }
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onWindowBlur);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    document.removeEventListener('pointerdown', onOutsidePointerDown, true);
    if (resizeObserver) resizeObserver.disconnect();
    if (audioCtx) {
      try { audioCtx.close(); } catch (err) { /* already closed */ }
      audioCtx = null;
    }
    disposeObject(scene);
    try {
      renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
    } catch (err) { /* renderer may already be gone */ }
  }

  // --- Initial state ---
  tufts.forEach((tuft) => respawnTuft(tuft, 6));
  if (cowRefs && cowRefs.mouthGrass) cowRefs.mouthGrass.visible = false;

  updateScoreHud();
  updateComboHud();
  updateTimeHud();
  updateMooHud();
  updatePauseButton();
  showOverlay(startEl, true);
  showOverlay(pausedEl, false);
  showOverlay(gameOverEl, false);
  updateCamera(1, true);
  resize();

  lastFrame = 0;
  gameLoopId = requestAnimationFrame(animate);

  return { destroy, pause: pauseGame };
}
