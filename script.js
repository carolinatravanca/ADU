
    //traducao
    const translations = {
          pt: {
        title: 'Down e cego ás compras',
        parts: [
          {heading: 'Sobre o Luis', text: 'Luís tem síndrome de Down e cegueira. Ele luta com conceitos abstratos, leitura e matemática. Ele trabalha em um mercado ensacando mantimentos e também gosta de fazer compras lá.'},
          {heading: 'Dificuldades', text: 'Luis muitas vezes fica confuso com muitas opções de produtos ou mudanças de layout.'},
          {heading: 'Como o Luis supera as suas dificuldades', text: 'Recentemente, um amigo apresentou-lhe uma aplicação de assistência digital suportada por IA que identifica produtos quando grava o corredor. O aplicativo fornece feedback de áudio, rastreia seus gastos e sugere o que ele deve fazer em seguida para obter o produto desejado. O amigo mostrou-lhe funcionalidades na app que ajudam muito o Luís: a app tem sons associados a diferentes ações, também funciona em vários dispositivos sem ter diferenças significativas na usabilidade.'}
        ],
        contactLabel: 'Se tiver dificuldades, envie um e‑mail para',
        contactEmail: 'helppersona@gmail.com'
      },
      en: {
        title: 'Down and Blind gone Shopping',
        parts: [
          {heading: 'About Luis', text: 'Luis has Down syndrome and blindness. He struggles with abstract concepts, reading and math. He works at a market bagging groceries and also enjoys shopping there.'},
          {heading: 'Difficulties:', text: 'Luis often gets confused by too many product options or layout changes.'},
          {heading: 'How Luis surpasses his difficulties:', text:'Recently, a friend introduced him to a digital assistive app supported by AI that identifies products when he records the aisle. The app provides audio feedback, tracks his spending, and suggests what he should do next to get his desired product. His friend showed him features in the app that help Luis a lot: the app has associated sounds to different actions, it also works on multiple devices without having significant differences on the usability.' }
        ],
        contactLabel: 'If you struggle, email us at',
        contactEmail: 'helppersona@gmail.com'
      }
  
    };

    //status aria-live para leitores de ecra
    function announce(message){
      const live = document.getElementById('sr-announcer');
      live.textContent = message;
    }

    //tamanho de texto
    function setTextSize(size){
      document.body.classList.remove('text-sm','text-lg');
      if(size === 'large') document.body.classList.add('text-sm');
      if(size === 'xlarge') document.body.classList.add('text-lg');
      announce('Text size: ' + size);
    }

    //selecao de lingua
    let currentLang = 'pt';

    function setLanguage(lang){
  currentLang = lang;
  const data = translations[lang];

  document.documentElement.lang = (lang === 'pt' ? 'en-US' : 'pt-PT');

  document.getElementById('page-title').textContent = data.title;

  const partsContainer = document.getElementById('parts');
  partsContainer.innerHTML = '';
  data.parts.forEach((p, idx)=>{
    const section = document.createElement('section');
    section.className = 'part card';
    section.setAttribute('aria-labelledby', `part-${idx}-heading`);
    section.id = `part-${idx}`;
    section.lang = lang;

    const h2 = document.createElement('h2');
    h2.id = `part-${idx}-heading`;
    h2.textContent = p.heading;
    h2.lang = lang; 
    section.appendChild(h2);

    const pEl = document.createElement('p');
    pEl.id = `part-${idx}-text`;
    pEl.textContent = p.text;
    pEl.lang = lang; 
    section.appendChild(pEl);

    partsContainer.appendChild(section);
  });

  //update label do email
  document.getElementById('contact-label').textContent = data.contactLabel;
  document.getElementById('contact-email').textContent = data.contactEmail;
  document.getElementById('contact-email').href = 'mailto:' + data.contactEmail;

  announce((lang === 'pt' ? 'English' : 'Português') + ' selected');
}


    //ajuda para acessibilidade do teclado
    document.addEventListener('DOMContentLoaded', ()=>{
    
      document.getElementById('size-select').addEventListener('change', e=> setTextSize(e.target.value));
      document.getElementById('lang-select').addEventListener('change', e=> setLanguage(e.target.value));

  
      setLanguage('pt');

      //foco no conteudo selecionado pelo teclado
      function handleFirstTab(e){ if(e.key === 'Tab'){ document.documentElement.classList.add('user-is-tabbing'); window.removeEventListener('keydown', handleFirstTab); }}
      window.addEventListener('keydown', handleFirstTab);
    });