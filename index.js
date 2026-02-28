
    // ===== Data (easy to edit) =====
    const SKILLS = [
      { name:'HTML', percent:95, cat:'frontend', badges:['Semantic','SEO','Accessibility'] },
      { name:'CSS', percent:90, cat:'frontend', badges:['Flex/Grid','Responsive','Animations'] },
      { name:'JavaScript', percent:90, cat:'frontend', cat:'tools' , badges:['ES6+','Fetch','Async'] },
      { name:'React', percent:85, cat:'frontend', badges:['Hooks','Router','State Mgmt'] },
      { name:'java', percent:90, cat:'tools' , badges:['Problem Solving','Data Structures','Algorithms'] },
      { name:'DSA With java', percent:90, cat:'tools', badges:['Arrays','LinkedList','Stacks','Queues'] },
      // { name:'Node.js', percent:85, cat:'backend', badges:['Express','REST APIs','Auth'] },
      // { name:'Express', percent:82, cat:'backend', badges:['Routing','Middleware','JWT'] },
      // { name:'MongoDB', percent:80, cat:'database', badges:['Mongoose','Aggregation','Atlas'] },
      // { name:'MySQL', percent:78, cat:'database', badges:['Joins','Indexes','Design'] },
      { name:'Git & GitHub', percent:85, badges:['Branches','PRs','Actions'] },
      { name:'Office Tools', percent:85, badges:['Microsoft Excel','Microsoft Word','PowerPoint'] },
      // { name:'Postman', percent:80, cat:'tools', badges:['Collections','Tests','Mock'] },
    ];

    const PROJECTS = [
      {title:'College Website (Major Project)', 
       type:'frontend', 
       img:'https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=1200&auto=format&fit=crop',
       tags:['HTML','CSS','JS','Dynamic Sections' , 'Major Project'], 
       link:'https://github.com/Rohit45200/Major-Project.git',
       desc:'Interactive, compact university site with dynamic content loading.'
      },
      {title:'Ecommercial Page (Major Project)', 
       type:'frontend', 
       img:'https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.J6KxizTcb0fa76ZYDxlpZwHaEK%3Fr%3D0%26pid%3DApi&sp=1755419935T8bd5990e152e90057db0544f5520475ab844d9b76736bce08e4cc75e1b73df4c',
       tags:['HTML','CSS','JS','Dynamic Sections' , 'Major Project','shopify style'], 
       link:'https://github.com/Rohit45200/Ecommercial-website.git',
       desc:'Shopify-style responsive e-commerce frontend with product listing, cart, wishlist, and modern UI.'
      },

      {title:'Learning Management System(LMS)',
       type:'frontend', 
       img:'https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.2pIflACowQCr_4zcMdum6gHaFC%3Fr%3D0%26pid%3DApi&sp=1755419091T9cbf748c933945539ce84aa178914ac6c791e7a179ed11a8ff3f1914efe0998d',
       tags:['lms', 'frontend', 'html', 'css', 'javascript', 'education', 'e-learning', 'responsive'], 
       link:'https://github.com/Rohit45200/Mini-Project.git', 
       desc:'Frontend-only LMS with interactive courses, quizzes, and assignments'
      },
      {title:'Digital Watch', 
        type:'frontend',
        img:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop',
       tags:['JS','Clock','UI', 'Mini Project'], 
       link:'https://github.com/Rohit45200/Mini-Project.git', 
       desc:'Minimal digital clock with date/time formatting.'},
      {title:'Spotify Clone', 
        type:'frontend', img:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop',
       tags:['Audio','UI','Playlist','Mini Project'], 
       link:'https://github.com/Rohit45200/Mini-Project.git', 
       desc:'UI/UX clone with custom audio controls.'},
      {title:'Calculator', 
        type:'frontend', 
        img:'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
       tags:['Math','Keyboard','Theme', 'Mini Project'], 
       link:'https://github.com/Rohit45200/Mini-Project.git', 
       desc:'Keyboard-friendly calculator with history.'},
      {title:'Random Number Generator', 
        type:'frontend', 
        img:'https://images.unsplash.com/photo-1503252947848-7338d3f92f31?q=80&w=1200&auto=format&fit=crop',
       tags:['Random','Copy','Range', 'Mini Project'], 
       link:'https://github.com/Rohit45200/Mini-Project.git', 
       desc:'Generates random numbers in ranges with copy feature.'},
    ];

    // ===== Helpers =====
    const $ = (sel,scope=document) => scope.querySelector(sel);
    const $$ = (sel,scope=document) => [...scope.querySelectorAll(sel)];

    // Year
    $('#year').textContent = new Date().getFullYear();

    // Theme toggle (simple)
    const themeBtn = $('#themeToggle');
    let dark = true;
    themeBtn.addEventListener('click',()=>{
      dark = !dark;
      document.documentElement.style.filter = dark ? 'none' : 'invert(1) hue-rotate(180deg)';
      themeBtn.querySelector('span').textContent = dark ? 'Dark' : 'Light';
      themeBtn.querySelector('i').className = dark ? 'bx bx-moon' : 'bx bx-sun';
    });

    // Build Skills
    const grid = $('#skillsGrid');
    function renderSkills(cat='all'){
      grid.innerHTML = '';
      SKILLS.filter(s=>cat==='all'||s.cat===cat).forEach(s=>{
        const el = document.createElement('div');
        el.className='skill';
        el.innerHTML = `
          <h4>${s.name}</h4>
          <div class="prog"><span style="width:${s.percent}%"></span></div>
          <div class="badges">${s.badges.map(b=>`<span class='badge'>${b}</span>`).join('')}</div>
        `;
        grid.appendChild(el);
      });
    }
    renderSkills();
    $$('#skillFilters .chip').forEach(ch=>{
      ch.addEventListener('click',()=>{
        $$('#skillFilters .chip').forEach(c=>c.classList.remove('active'));
        ch.classList.add('active');
        renderSkills(ch.dataset.skill);
      })
    })

    // Build Projects
    const pGrid = $('#projectGrid');
    function renderProjects(filter='all'){
      pGrid.innerHTML = '';
      PROJECTS.filter(p=>filter==='all'||p.type===filter).forEach(p=>{
        const card = document.createElement('a');
        card.href = p.link;
        card.target = '_blank';
        card.rel = 'noopener';
        card.className = 'project card';
        card.innerHTML = `
          <img src="${p.img}" alt="${p.title}">
          <div class="meta">
            <strong>${p.title}</strong>
            <p style="margin:6px 0 8px;color:var(--muted)">${p.desc}</p>
            <div class="tags">${p.tags.map(t=>`<span class='badge'>${t}</span>`).join('')}</div>
          </div>
        `;
        pGrid.appendChild(card);
      })
    }
    renderProjects();
    $$('#projFilters .chip').forEach(ch=>{
      ch.addEventListener('click',()=>{
        $$('#projFilters .chip').forEach(c=>c.classList.remove('active'));
        ch.classList.add('active');
        renderProjects(ch.dataset.filter);
      })
    })

    // Contact form (EmailJS ready)
    const toast = $('#toast');
    $('#contactForm').addEventListener('submit', async (e)=>{
      e.preventDefault();
      // If using EmailJS, uncomment next lines and add your IDs
      emailjs.init('J4QnGvpAcn58ViQuu');
      await emailjs.send('service_dc0q1ov','template_lqvf7wc', Object.fromEntries(new FormData(e.target)) );
      toast.style.display='block';
      toast.textContent='Message sent successfully!';
      setTimeout(()=> toast.style.display='none', 3000);
      e.target.reset();
    });
  