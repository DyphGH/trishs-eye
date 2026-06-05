document.addEventListener('contextmenu', e => e.preventDefault()); 
        document.addEventListener('dragstart', e => e.preventDefault()); 
        
        document.addEventListener('keydown', function(e) {
            if(e.key === 'F12' || 
              (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) || 
              (e.ctrlKey && (e.key === 'U' || e.key === 'S')) ||
              e.key === 'PrintScreen') {
                e.preventDefault();
                alert("As imagens deste site estão protegidas por direitos de autor (Copyright © Trish Symmonds).");
            }
        });
        
        document.addEventListener('keyup', (e) => {
            if (e.key == 'PrintScreen') {
                navigator.clipboard.writeText('');
                alert("As imagens deste site estão protegidas por direitos de autor (Copyright © Trish Symmonds).");
            }
        });

        if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
        
        let isScrolling = false;

        function toggleLangMenu(tipo) {
            document.getElementById('lang-dropdown-' + tipo).classList.toggle('show');
        }

        document.addEventListener('click', function(e) {
            if (!e.target.closest('.lang-selector')) {
                document.querySelectorAll('.lang-dropdown').forEach(el => el.classList.remove('show'));
            }
        });

        function selecionarIdiomaOpcao() {
            const n = idiomaAtualSite === 'pt' ? 'en' : 'pt';
            document.querySelectorAll('.lang-dropdown').forEach(el => el.classList.remove('show'));
            entrarNoSite(n);
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
        }

        // --- BASE DE DADOS ATUALIZADA (VENDIDAS) ---
        // Apenas 'or4' (Labirinto Dourado) está true, o resto false
        const b = {
            o1: { i: ['assets/images/r3.webp', 'assets/images/r1.webp', 'assets/images/r2.webp'], pt: { t: "Oceano Profundo", b: "Esta obra representa a calma do oceano em tons de azul profundo e detalhes metálicos." }, en: { t: "Deep Ocean", b: "This piece represents the calm of the ocean in deep blue tones and metallic details." }, vendida: false },
            o2: { i: ['assets/images/s2.webp', 'assets/images/s1.webp', 'assets/images/s3.webp'], pt: { t: "Vento em Tela", b: "A energia do vento capturada numa explosão de cores e linhas que nunca se cruzam." }, en: { t: "Wind on Canvas", b: "The energy of the wind captured in an explosion of colors and lines that never cross." }, vendida: false },
            o3: { i: ['assets/images/t3.webp', 'assets/images/t1.webp', 'assets/images/t2.webp'], pt: { t: "Horizonte", b: "Inspirado no momento exato em que o céu toca a linha da água." }, en: { t: "Horizon", b: "Inspired by the exact moment the sky touches the water line." }, vendida: false },
            o4: { i: ['assets/images/ri2.webp', 'assets/images/ri1.webp', 'assets/images/ri3.webp'], pt: { t: "Coral", b: "Uma viagem às profundezas para capturar as cores vibrantes dos recifes escondidos." }, en: { t: "Coral", b: "A journey to the depths to capture the vibrant colors of hidden reefs." }, vendida: false },
            o5: { i: ['assets/images/azull.webp', 'assets/images/azulf.webp', 'assets/images/azulr.webp'], pt: { t: "Abismo Dourado", b: "Uma exploração do contraste entre o desconhecido e a esperança. Esta peça mergulha nos tons escuros do oceano." }, en: { t: "Golden Abyss", b: "An exploration of contrast between the unknown and hope. This piece dives into the ocean's darkest tones." }, vendida: false },
            o6: { i: ['assets/images/azul1l.webp', 'assets/images/azul1f.webp', 'assets/images/azul1r.webp'], pt: { t: "Reflexos de Safira", b: "Uma dança rítmica entre a luz e a água refletindo tonalidades vibrantes." }, en: { t: "Sapphire Reflections", b: "A rhythmic dance between light and water reflecting vibrant sapphire hues." }, vendida: false },
            o7: { i: ['assets/images/azul2l.webp', 'assets/images/azul2f.webp', 'assets/images/azul2r.webp'], pt: { t: "Ondas de Tinta", b: "Linhas moldadas pelo vento, traduzidas pela espátula com vigor." }, en: { t: "Waves of Paint", b: "Lines shaped by the wind, translated by the palette knife vigorously." }, vendida: false },
            o8: { i: ['assets/images/azul3l.webp', 'assets/images/azul3f.webp', 'assets/images/azul3r.webp'], pt: { t: "O Início", b: "A primeira centelha de imaginação traduzida em tons de azul." }, en: { t: "The Beginning", b: "The very first spark of imagination translated into shades of blue." }, vendida: false },
            og1: { i: ['assets/images/goldl.webp', 'assets/images/goldf.webp', 'assets/images/goldr.webp'], pt: { t: "Fusão de Ouro", b: "A beleza do ouro fundido fluindo sobre a tela." }, en: { t: "Golden Fusion", b: "The beauty of molten gold flowing across the canvas." }, vendida: false },
            og2: { i: ['assets/images/gold1l.webp', 'assets/images/gold1f.webp', 'assets/images/gold1r.webp'], pt: { t: "Alquimia da Luz", b: "Onde a escuridão encontra o brilho dourado." }, en: { t: "Alchemy of Light", b: "Where darkness meets golden radiance." }, vendida: false },
            og3: { i: ['assets/images/gold2l.webp', 'assets/images/gold2f.webp', 'assets/images/gold2r.webp'], pt: { t: "Raio de Sol", b: "Uma explosão de calor e brilho." }, en: { t: "Sunbeam", b: "An explosion of warmth and radiance." }, vendida: false },
            ogr1: { i: ['assets/images/green1l.webp', 'assets/images/green1f.webp', 'assets/images/green1r.webp'], pt: { t: "Sussurro da Floresta", b: "Uma viagem orgânica por texturas verdes vibrantes." }, en: { t: "Forest Whisper", b: "An organic journey through vibrant green textures." }, vendida: false },
            ogr2: { i: ['assets/images/greenl.webp', 'assets/images/greenf.webp', 'assets/images/greenr.webp'], pt: { t: "Rios Esmeralda", b: "Padrões fluidos que imitam correntes naturais." }, en: { t: "Emerald Rivers", b: "Fluid patterns mimicking natural currents." }, vendida: false },
            op1: { i: ['assets/images/purplel.webp', 'assets/images/purplef.webp', 'assets/images/purpler.webp'], pt: { t: "Sinfonia Púrpura", b: "Uma dança vibrante de tons violeta e dourado." }, en: { t: "Purple Symphony", b: "A vibrant dance of intertwining violet and gold tones." }, vendida: false },
            op2: { i: ['assets/images/purple1l.webp', 'assets/images/purple1f.webp', 'assets/images/purple1r.webp'], pt: { t: "O Portal", b: "Camadas profundas de azul e roxo convergem para o centro." }, en: { t: "The Portal", b: "Deep layers of blue and purple converge towards the center." }, vendida: false },
            or1: { i: ['assets/images/randoml.webp', 'assets/images/randomf.webp', 'assets/images/randomr.webp'], pt: { t: "Explosão Cromática", b: "Uma profusão de cores vivas e contrastantes." }, en: { t: "Chromatic Explosion", b: "A profusion of vivid and contrasting colors merging organically." }, vendida: false },
            or2: { i: ['assets/images/random1l.webp', 'assets/images/random1f.webp', 'assets/images/random1r.webp'], pt: { t: "Onda de Turquesa", b: "Tons de azul turquesa e laranja cruzam-se numa onda hipnótica." }, en: { t: "Turquoise Wave", b: "Turquoise and orange shades cross in a hypnotic wave." }, vendida: false },
            or3: { i: ['assets/images/random2l.webp', 'assets/images/random2f.webp', 'assets/images/random2r.webp'], pt: { t: "Noite de Néon", b: "Traços luminosos revelam-se como relâmpagos de cor pura." }, en: { t: "Neon Night", b: "Luminous streaks reveal themselves like flashes of pure color." }, vendida: false },
            or4: { i: ['assets/images/random3l.webp', 'assets/images/random3f.webp', 'assets/images/random3r.webp'], pt: { t: "Labirinto Dourado", b: "Textura rica com espirais e linhas douradas." }, en: { t: "Golden Labyrinth", b: "Rich texture with golden spirals and lines." }, vendida: true }
        };
        
        let idiomaAtualSite = 'pt';
        let obraAbertaAtual = '';

        function aplicarIdioma(i) {
            idiomaAtualSite = i; 
            const ptTD = "Português", enTD = "English", ptTM = "Pt", enTM = "Eng", ptF = "assets/images/pt.png", enF = "assets/images/eng.png";
            
            document.getElementById('flag-current-desk').src = i === 'pt' ? ptF : enF;
            document.getElementById('txt-current-desk').innerText = i === 'pt' ? ptTD : enTD;
            document.getElementById('flag-option-desk').src = i === 'pt' ? enF : ptF;
            document.getElementById('txt-option-desk').innerText = i === 'pt' ? enTD : ptTD;
            document.getElementById('flag-current-mob').src = i === 'pt' ? ptF : enF;
            document.getElementById('txt-current-mob').innerText = i === 'pt' ? ptTM : enTM;
            document.getElementById('flag-option-mob').src = i === 'pt' ? enF : ptF;
            document.getElementById('txt-option-mob').innerText = i === 'pt' ? enTM : ptTM;
            
            if (i === 'en') {
                document.getElementById('link-contacto-pc').innerText = "Contact";
                document.getElementById('link-arte-pc').innerText = "Artwork"; 
                document.getElementById('link-historia-pc').innerText = "History";
                document.getElementById('link-contacto-mob').innerText = "Contact";
                document.getElementById('link-arte-mob').innerText = "Artwork"; 
                document.getElementById('link-historia-mob').innerText = "History";
                document.getElementById('btn-descobrir').innerText = "Artwork";
                document.getElementById('titulo-galeria').innerText = "Collections";
                document.getElementById('titulo-historia').innerText = "My Story";
                document.getElementById('titulo-contacto').innerText = "Get in Touch";
                document.getElementById('texto-poema').innerHTML = 'From imagination to canvas, from adventure to frame...<br>Lines shaped by the wind, acrylic dried by time.';
                document.querySelectorAll('.txt-explorar').forEach(e => e.innerText = "Explore Collection");
                document.querySelectorAll('.txt-gold-titulo').forEach(e => e.innerText = "Golden Embers");
                document.querySelectorAll('.txt-green-titulo').forEach(e => e.innerText = "Emerald Flow");
                document.querySelectorAll('.txt-purple-titulo').forEach(e => e.innerText = "Violet Mystique");
                document.querySelectorAll('.txt-random-titulo').forEach(e => e.innerText = "Spectrum Flux");
                document.getElementById('historia-titulo').innerText = "I am Trish Symmonds.";
                document.getElementById('historia-paragrafo-1').innerText = "Some time ago, after stopping work, I saw my daily life change completely — from perpetual motion to a profound silence.";
                document.getElementById('historia-paragrafo-2').innerText = "It was during the Covid period that I started painting, as a way to distract myself and relax. Alone, through trial and error, I learned and taught myself to create, transforming imagination into something real.";
                document.getElementById('historia-paragrafo-3').innerText = "With time, I evolved. And from many attempts, works were born that today carry something unique — they don't have a single meaning, but the one that each person feels when looking.";
                document.getElementById('historia-paragrafo-4').innerText = "And that is how I share a bit of myself… through my art. 🎨";
                document.getElementById('btn-fechar-marine').innerText = "CLOSE";
                document.getElementById('btn-fechar-gold').innerText = "CLOSE";
                document.getElementById('btn-fechar-green').innerText = "CLOSE";
                document.getElementById('btn-fechar-purple').innerText = "CLOSE";
                document.getElementById('btn-fechar-random').innerText = "CLOSE";
                document.querySelectorAll('.txt-instrucao-galeria').forEach(e => e.innerText = "Click on an artwork for details");
                document.getElementById('btn-fechar-detalhe').innerText = "BACK";
                document.getElementById('btn-pedir-info').innerText = "I want more info";
                document.getElementById('label-telefone').innerText = "WhatsApp / Phone";
                document.getElementById('form-nome').placeholder = "Name";
                document.getElementById('form-assunto').placeholder = "Subject";
                document.getElementById('form-mensagem').placeholder = "Message";
                document.getElementById('btn-enviar').innerText = "Send Message";
                document.getElementById('txt-copyright').innerText = "© 2026 Trish's Eye | Trish Symmonds. All rights reserved.";
            } else {
                document.getElementById('link-contacto-pc').innerText = "Contacto";
                document.getElementById('link-arte-pc').innerText = "Arte";
                document.getElementById('link-historia-pc').innerText = "História";
                document.getElementById('link-contacto-mob').innerText = "Contacto";
                document.getElementById('link-arte-mob').innerText = "Arte";
                document.getElementById('link-historia-mob').innerText = "História";
                document.getElementById('btn-descobrir').innerText = "Arte";
                document.getElementById('titulo-galeria').innerText = "Coleções";
                document.getElementById('titulo-historia').innerText = "A Minha História";
                document.getElementById('titulo-contacto').innerText = "Contacto";
                document.getElementById('texto-poema').innerHTML = 'Da imaginação ao quadro, da aventura à moldura...<br>Linhas moldadas pelo vento, acrílico seco pelo tempo.';
                document.querySelectorAll('.txt-explorar').forEach(e => e.innerText = "Explorar Coleção");
                document.querySelectorAll('.txt-gold-titulo').forEach(e => e.innerText = "Brasas Douradas");
                document.querySelectorAll('.txt-green-titulo').forEach(e => e.innerText = "Fluxo Esmeralda");
                document.querySelectorAll('.txt-purple-titulo').forEach(e => e.innerText = "Mística Violeta");
                document.querySelectorAll('.txt-random-titulo').forEach(e => e.innerText = "Explosão de Cores");
                document.getElementById('historia-titulo').innerText = "Sou Trish Symmonds.";
                document.getElementById('historia-paragrafo-1').innerText = "Há algum tempo, após deixar de trabalhar, vi o meu dia a dia mudar completamente — do movimento constante para o silêncio.";
                document.getElementById('historia-paragrafo-2').innerText = "Foi durante o período do Covid que comecei a pintar, como forma de me distrair e relaxar. Sozinha, entre falhas e erros, fui aprendendo e ensinando-me a criar, transformando a imaginação em algo real.";
                document.getElementById('historia-paragrafo-3').innerText = "Com o tempo, evoluí. E de muitas tentativas nasceram obras que hoje carregam algo unique — não têm um só significado, mas aquele que cada pessoa sente ao olhar.";
                document.getElementById('historia-paragrafo-4').innerText = "E é assim que partilho um pouco de mim… através da minha arte. 🎨";
                document.getElementById('btn-fechar-marine').innerText = "FECHAR";
                document.getElementById('btn-fechar-gold').innerText = "FECHAR";
                document.getElementById('btn-fechar-green').innerText = "FECHAR";
                document.getElementById('btn-fechar-purple').innerText = "FECHAR";
                document.getElementById('btn-fechar-random').innerText = "FECHAR";
                document.querySelectorAll('.txt-instrucao-galeria').forEach(e => e.innerText = "Clique numa obra para ver detalhes");
                document.getElementById('btn-fechar-detalhe').innerText = "VOLTAR";
                document.getElementById('btn-pedir-info').innerText = "Quero mais informações";
                document.getElementById('label-telefone').innerText = "WhatsApp / Telefone";
                document.getElementById('form-nome').placeholder = "Nome";
                document.getElementById('form-assunto').placeholder = "Assunto";
                document.getElementById('form-mensagem').placeholder = "Mensagem";
                document.getElementById('btn-enviar').innerText = "Enviar Mensagem";
                document.getElementById('txt-copyright').innerText = "© 2026 Trish's Eye | Trish Symmonds. Todos os direitos reservados.";
            }
        }

        window.addEventListener('DOMContentLoaded', (e) => {
            window.scrollTo(0, 0);
            
            // --- INJETAR SELOS "SOLD" NAS MINIATURAS AUTOMATICAMENTE ---
            const mapIds = {
                'o1': 'obra1', 'o2': 'obra2', 'o3': 'obra3', 'o4': 'obra4', 'o5': 'obra5', 'o6': 'obra6', 'o7': 'obra7', 'o8': 'obra8',
                'og1': 'obra_gold_1', 'og2': 'obra_gold_2', 'og3': 'obra_gold_3',
                'ogr1': 'obra_green_1', 'ogr2': 'obra_green_2',
                'op1': 'obra_purple_1', 'op2': 'obra_purple_2',
                'or1': 'obra_random_1', 'or2': 'obra_random_2', 'or3': 'obra_random_3', 'or4': 'obra_random_4'
            };

            for (const key in b) {
                if (b[key].vendida) {
                    const htmlId = mapIds[key];
                    const trilho = document.getElementById('trilho-' + htmlId);
                    if (trilho) {
                        const containers = trilho.querySelectorAll('.container-imagem-relativa');
                        containers.forEach(container => {
                            const soldImg = document.createElement('img');
                            soldImg.src = 'assets/images/sold.png';
                            soldImg.classList.add('img-vendida');
                            soldImg.draggable = false;
                            soldImg.loading = 'lazy';
                            container.appendChild(soldImg);
                        });
                    }
                }
            }

            const ig = localStorage.getItem('idiomaPreferidoTrish');
            if (ig) {
                document.getElementById('splash-screen').style.display = 'none';
                const s = document.getElementById('site-principal');
                s.style.display = 'block';
                s.style.opacity = '1';
                aplicarIdioma(ig);
            }
        });

        function entrarNoSite(i) {
            localStorage.setItem('idiomaPreferidoTrish', i);
            const sp = document.getElementById('splash-screen');
            const s = document.getElementById('site-principal');
            s.style.display = 'block';
            setTimeout(() => { s.style.transition = 'opacity 1.5s ease-in-out'; s.style.opacity = '1'; }, 50);
            sp.style.opacity = '0';
            setTimeout(() => { sp.style.display = 'none'; }, 800);
            aplicarIdioma(i);
        }

        function rolarPara(i) {
            if (isScrolling) return;
            isScrolling = true;
            const t = document.getElementById(i);
            const tp = t.getBoundingClientRect().top + window.pageYOffset;
            const sp = window.pageYOffset;
            const d = tp - sp;
            const dur = 1500; 
            let s = null;
            window.requestAnimationFrame(function step(time) {
                if (!s) s = time;
                const p = time - s;
                const pp = Math.min(p / dur, 1);
                const e = pp < .5 ? 4 * Math.pow(pp, 3) : 1 - Math.pow(-2 * pp + 2, 3) / 2;
                window.scrollTo(0, sp + d * e);
                if (p < dur) { window.requestAnimationFrame(step); } 
                else { isScrolling = false; }
            });
        }

        function abrirMenuMobile() { document.getElementById('menu-mobile').classList.add('ativo'); }
        function fecharMenuMobile() { document.getElementById('menu-mobile').classList.remove('ativo'); }
        function irPara(i) { fecharMenuMobile(); rolarPara(i); }

        let v = { 
            'obra1': 1, 'obra2': 1, 'obra3': 1, 'obra4': 1, 'obra5': 1, 'obra6': 1, 'obra7': 1, 'obra8': 1,
            'obra_gold_1': 1, 'obra_gold_2': 1, 'obra_gold_3': 1,
            'obra_green_1': 1, 'obra_green_2': 1,
            'obra_purple_1': 1, 'obra_purple_2': 1,
            'obra_random_1': 1, 'obra_random_2': 1, 'obra_random_3': 1, 'obra_random_4': 1
        };

        function rs(l) {
            l.forEach(i => {
                v[i] = 1;
                const t = document.getElementById(`trilho-${i}`);
                if(t) {
                    t.style.transition = 'none'; 
                    t.style.transform = `translateX(-33.333%)`;
                    setTimeout(() => { t.style.transition = 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'; }, 50);
                    as(i);
                }
            });
        }

        function abrirLivroMarine() {
            const m = document.getElementById('livro-aberto-marine');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
            document.body.style.overflow = 'hidden'; 
            rs(['obra1', 'obra2', 'obra3', 'obra4', 'obra5', 'obra6', 'obra7', 'obra8']);
        }

        function abrirLivroGold() {
            const m = document.getElementById('livro-aberto-gold');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
            document.body.style.overflow = 'hidden'; 
            rs(['obra_gold_1', 'obra_gold_2', 'obra_gold_3']);
        }

        function abrirLivroGreen() {
            const m = document.getElementById('livro-aberto-green');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
            document.body.style.overflow = 'hidden'; 
            rs(['obra_green_1', 'obra_green_2']);
        }

        function abrirLivroPurple() {
            const m = document.getElementById('livro-aberto-purple');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
            document.body.style.overflow = 'hidden'; 
            rs(['obra_purple_1', 'obra_purple_2']);
        }

        function abrirLivroRandom() {
            const m = document.getElementById('livro-aberto-random');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
            document.body.style.overflow = 'hidden'; 
            rs(['obra_random_1', 'obra_random_2', 'obra_random_3', 'obra_random_4']);
        }

        function fecharLivro(id) {
            const m = document.getElementById(id);
            if(m) {
                m.style.opacity = '0';
                setTimeout(() => { m.style.display = 'none'; }, 500);
                document.body.style.overflow = 'auto'; 
            }
        }

        function mudarVista(d, id) {
            let n = v[id] + d;
            if (n < 0) n = 0;
            if (n > 2) n = 2;
            if (n !== v[id]) {
                v[id] = n;
                document.getElementById(`trilho-${id}`).style.transform = `translateX(${-(v[id] * 33.333)}%)`;
                as(id);
            }
        }

        function as(id) {
            let s = id;
            if (id === 'obra_gold_1') s = 'gold1';
            if (id === 'obra_gold_2') s = 'gold2';
            if (id === 'obra_gold_3') s = 'gold3';
            if (id === 'obra_green_1') s = 'green1';
            if (id === 'obra_green_2') s = 'green2';
            if (id === 'obra_purple_1') s = 'purple1';
            if (id === 'obra_purple_2') s = 'purple2';
            if (id === 'obra_random_1') s = 'random1';
            if (id === 'obra_random_2') s = 'random2';
            if (id === 'obra_random_3') s = 'random3';
            if (id === 'obra_random_4') s = 'random4';
            
            if (v[id] === 0) document.getElementById(`seta-esq-${s.replace('obra_','')}`).classList.add('escondida'); else document.getElementById(`seta-esq-${s.replace('obra_','')}`).classList.remove('escondida');
            if (v[id] === 2) document.getElementById(`seta-dir-${s.replace('obra_','')}`).classList.add('escondida'); else document.getElementById(`seta-dir-${s.replace('obra_','')}`).classList.remove('escondida');
        }

        let vga = 1;

        function abrirDetalheGigante(id) {
            obraAbertaAtual = id;
            let realId = id;
            if (id === 'obra1') realId = 'o1';
            if (id === 'obra2') realId = 'o2';
            if (id === 'obra3') realId = 'o3';
            if (id === 'obra4') realId = 'o4';
            if (id === 'obra5') realId = 'o5';
            if (id === 'obra6') realId = 'o6';
            if (id === 'obra7') realId = 'o7';
            if (id === 'obra8') realId = 'o8';
            if (id === 'obra_gold_1') realId = 'og1';
            if (id === 'obra_gold_2') realId = 'og2';
            if (id === 'obra_gold_3') realId = 'og3';
            if (id === 'obra_green_1') realId = 'ogr1';
            if (id === 'obra_green_2') realId = 'ogr2';
            if (id === 'obra_purple_1') realId = 'op1';
            if (id === 'obra_purple_2') realId = 'op2';
            if (id === 'obra_random_1') realId = 'or1';
            if (id === 'obra_random_2') realId = 'or2';
            if (id === 'obra_random_3') realId = 'or3';
            if (id === 'obra_random_4') realId = 'or4';

            const o = b[realId];
            
            // Gerir carimbos "SOLD" no ecrã gigante dinamicamente
            const giantModal = document.getElementById('modal-obra-detalhe');
            giantModal.querySelectorAll('.img-vendida').forEach(e => e.remove()); // Limpar carimbos anteriores

            if (o.vendida) {
                giantModal.querySelectorAll('.container-imagem-relativa').forEach(container => {
                    const soldImg = document.createElement('img');
                    soldImg.src = 'assets/images/sold.png';
                    soldImg.classList.add('img-vendida', 'no-select');
                    soldImg.draggable = false;
                    soldImg.loading = 'lazy';
                    container.appendChild(soldImg);
                });
            }

            document.getElementById('texto-detalhe-titulo').innerText = o[idiomaAtualSite].t;
            document.getElementById('texto-detalhe-bio').innerText = o[idiomaAtualSite].b;

            // Atualizar o botão com base no facto da arte estar vendida
            const btnInfo = document.getElementById('btn-pedir-info');
            if (o.vendida) {
                btnInfo.innerText = idiomaAtualSite === 'pt' ? "Interesse em recriação" : "Interested in recreation";
            } else {
                btnInfo.innerText = idiomaAtualSite === 'pt' ? "Quero mais informações" : "I want more info";
            }

            document.getElementById('img-gigante-esq').src = o.i[0];
            document.getElementById('img-gigante-centro').src = o.i[1];
            document.getElementById('img-gigante-dir').src = o.i[2];

            vga = 1;
            const t = document.getElementById('trilho-gigante');
            t.style.transition = 'none'; 
            t.style.transform = `translateX(-33.333%)`;
            setTimeout(() => { t.style.transition = 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'; }, 50);
            asg();

            const m = document.getElementById('modal-obra-detalhe');
            m.style.display = 'block';
            setTimeout(() => { m.style.opacity = '1'; }, 10);
        }

        function fecharDetalheGigante() {
            const m = document.getElementById('modal-obra-detalhe');
            m.style.opacity = '0';
            setTimeout(() => { m.style.display = 'none'; }, 500);
        }

        function mudarVistaGigante(d) {
            let n = vga + d;
            if (n < 0) n = 0;
            if (n > 2) n = 2;
            if (n !== vga) {
                vga = n;
                document.getElementById('trilho-gigante').style.transform = `translateX(${-(vga * 33.333)}%)`;
                asg();
            }
        }

        function asg() {
            if (vga === 0) document.getElementById('seta-esq-gigante').classList.add('escondida'); else document.getElementById('seta-esq-gigante').classList.remove('escondida');
            if (vga === 2) document.getElementById('seta-dir-gigante').classList.add('escondida'); else document.getElementById('seta-dir-gigante').classList.remove('escondida');
        }

        function enviarParaContacto() {
            let realId = obraAbertaAtual;
            if (realId === 'obra1') realId = 'o1';
            if (realId === 'obra2') realId = 'o2';
            if (realId === 'obra3') realId = 'o3';
            if (realId === 'obra4') realId = 'o4';
            if (realId === 'obra5') realId = 'o5';
            if (realId === 'obra6') realId = 'o6';
            if (realId === 'obra7') realId = 'o7';
            if (realId === 'obra8') realId = 'o8';
            if (realId === 'obra_gold_1') realId = 'og1';
            if (realId === 'obra_gold_2') realId = 'og2';
            if (realId === 'obra_gold_3') realId = 'og3';
            if (realId === 'obra_green_1') realId = 'ogr1';
            if (realId === 'obra_green_2') realId = 'ogr2';
            if (realId === 'obra_purple_1') realId = 'op1';
            if (realId === 'obra_purple_2') realId = 'op2';
            if (realId === 'obra_random_1') realId = 'or1';
            if (realId === 'obra_random_2') realId = 'or2';
            if (realId === 'obra_random_3') realId = 'or3';
            if (realId === 'obra_random_4') realId = 'or4';

            const o = b[realId];
            const t = o[idiomaAtualSite].t;

            // Preenchimento de contacto automático para peças VENDIDAS
            if (o.vendida) {
                if (idiomaAtualSite === 'pt') {
                    document.getElementById('form-assunto').value = "Pedido de Recriação: " + t;
                    document.getElementById('form-mensagem').value = "Olá Trish, vi que a obra '" + t + "' já foi vendida, mas gostaria de saber se é possível recriar a mesma arte ou alguma muito parecida.";
                } else {
                    document.getElementById('form-assunto').value = "Recreation Request: " + t;
                    document.getElementById('form-mensagem').value = "Hi Trish, I saw that the artwork '" + t + "' is already sold, but I would like to know if it is possible to recreate the same art or something very similar.";
                }
            } else {
            // Preenchimento de contacto para peças DISPONÍVEIS
                document.getElementById('form-assunto').value = "Informação: " + t;
                if (idiomaAtualSite === 'pt') {
                    document.getElementById('form-mensagem').value = "Olá Trish, gostaria de obter mais informações sobre a obra '" + t + "'.";
                } else {
                    document.getElementById('form-mensagem').value = "Hi Trish, I would like to get more information about the artwork '" + t + "'.";
                }
            }

            fecharDetalheGigante();
            fecharLivro('livro-aberto-marine');
            fecharLivro('livro-aberto-gold');
            fecharLivro('livro-aberto-green');
            fecharLivro('livro-aberto-purple');
            fecharLivro('livro-aberto-random');

            setTimeout(() => { rolarPara('seccao-contacto'); }, 400);
        }

        document.getElementById('form-contacto').addEventListener('submit', function(e) {
            e.preventDefault(); 
            const f = e.target;
            const fd = new FormData(f);
            const btn = document.getElementById('btn-enviar');
            const to = btn.innerText;

            btn.innerText = "A enviar..."; 

            fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(fd).toString() })
            .then(() => {
                btn.innerText = "Mensagem Enviada!";
                btn.style.backgroundColor = "#D4AF37"; 
                btn.style.color = "#111";
                btn.style.borderColor = "#D4AF37";
                f.reset(); 
                setTimeout(() => {
                    btn.innerText = to;
                    btn.style.backgroundColor = "transparent";
                    btn.style.color = "#fff";
                    btn.style.borderColor = "#fff";
                }, 4000);
            })
            .catch((er) => { alert("Ocorreu um erro. Por favor tente novamente mais tarde."); btn.innerText = to; });
        });

        document.querySelectorAll('.modal-livro-aberto').forEach(m => {
            m.addEventListener('click', function(e) {
                if (e.target === this || e.target.classList.contains('conteudo-galeria') || e.target.classList.contains('grelha-fotos')) {
                    fecharLivro(this.id);
                }
            });
        });

        document.getElementById('modal-obra-detalhe').addEventListener('click', function(e) {
            if (e.target === this || e.target.classList.contains('layout-detalhe') || e.target.classList.contains('detalhe-centro')) {
                fecharDetalheGigante();
            }
        });
