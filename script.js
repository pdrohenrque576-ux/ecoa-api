const state = {
  profile: {
    name: 'Samuel',
    needs: ['Texto simples', 'Prioridade em acessibilidade digital', 'Explicações objetivas'],
    preference: 'Texto simples'
  }
};

const assistantReplies = [
  {
    keys: ['ergonomia', 'posto', 'cadeira'],
    reply: 'Encontrei um fluxo interno para adaptação ergonômica: registrar a demanda, enviar para Ergonomia e Saúde Ocupacional, e acompanhar o retorno pelo RH do setor.'
  },
  {
    keys: ['relatório', 'relatorio', 'explicar', 'resumir'],
    reply: 'Posso simplificar relatórios internos em linguagem clara. Neste protótipo, a orientação é: destacar objetivo, riscos, providências e responsáveis.'
  },
  {
    keys: ['anônimo', 'anonimo', 'anônima'],
    reply: 'Você pode abrir a demanda de forma anônima. O sistema mantém o conteúdo para análise sem expor sua identificação ao setor de destino.'
  },
  {
    keys: ['ti', 'software', 'sistema', 'acessibilidade digital'],
    reply: 'Demandas tecnológicas são classificadas e encaminhadas para TIC com base nas normas internas, histórico de solução e prioridade de impacto.'
  }
];

function $(id) {
  return document.getElementById(id);
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  $(screenId).classList.add('active');
}

function renderNeeds() {
  const list = $('needs-list');
  list.innerHTML = '';
  state.profile.needs.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  $('user-name').textContent = state.profile.name;
  $('profile-name').value = state.profile.name;
  $('profile-needs').value = state.profile.needs.join(', ');
  $('profile-preference').value = state.profile.preference;
}

$('demo-fill').addEventListener('click', () => {
  $('email').value = 'samuel@petrobras.com.br';
  $('password').value = '1234';
});

$('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = $('email').value.trim();
  const password = $('password').value.trim();

  if (!email.endsWith('@petrobras.com.br')) {
    alert('Use um e-mail corporativo no formato @petrobras.com.br');
    return;
  }

  if (password.length < 4) {
    alert('Informe uma senha com pelo menos 4 caracteres.');
    return;
  }

  const localName = email.split('@')[0];
  state.profile.name = localName.charAt(0).toUpperCase() + localName.slice(1);
  renderNeeds();
  seedChat();
  showScreen('dashboard-screen');
});

$('logout').addEventListener('click', () => showScreen('login-screen'));

const navButtons = document.querySelectorAll('.nav-btn');
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    $('tab-' + btn.dataset.tab).classList.add('active');
  });
});

function addMessage(text, role = 'bot') {
  const box = $('chat-box');
  const msg = document.createElement('div');
  msg.className = `message ${role}`;
  msg.textContent = text;
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

function seedChat() {
  $('chat-box').innerHTML = '';
  addMessage('Olá. Sou a IA interna de acessibilidade. Posso responder dúvidas, orientar solicitações e simplificar normas e relatórios internos.');
}

function getAssistantReply(text) {
  const normalized = text.toLowerCase();
  const match = assistantReplies.find(item => item.keys.some(key => normalized.includes(key)));
  if (match) return match.reply;
  return 'Analisei sua mensagem. Neste protótipo, eu classificaria a demanda, buscaria soluções internas já cadastradas e, se necessário, encaminharia para RH, TIC, Saúde ou Serviços Prediais com opção de atendimento humanizado.';
}

$('send-chat').addEventListener('click', () => {
  const input = $('chat-input');
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  addMessage(getAssistantReply(text), 'bot');
  input.value = '';
});

$('chat-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('send-chat').click();
});

$('request-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const type = $('request-type').value;
  const description = $('request-description').value.trim();
  const anonymous = $('anonymous').checked;
  const human = $('human-support').checked;

  const areaMap = {
    'Arquitetônica': 'Serviços Prediais',
    'Comunicacional': 'Comunicação Interna',
    'Tecnológica': 'TIC',
    'Transporte': 'RH e Logística',
    'Institucional': 'RH',
    'Atitudinal': 'RH e Liderança do setor',
    'Ergonômica': 'Saúde e Ergonomia'
  };

  const result = $('request-result');
  result.classList.remove('hidden');
  result.innerHTML = `
    <strong>Solicitação registrada com sucesso.</strong><br>
    Classificação automática: <strong>${type}</strong><br>
    Área sugerida: <strong>${areaMap[type]}</strong><br>
    Modo: <strong>${anonymous ? 'Anônimo' : 'Identificado'}</strong><br>
    Atendimento humanizado: <strong>${human ? 'Solicitado' : 'Não solicitado'}</strong><br>
    Resumo: ${description || 'Sem descrição detalhada.'}
  `;

  $('request-description').value = '';
  $('anonymous').checked = false;
  $('human-support').checked = false;
});

$('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();
  state.profile.name = $('profile-name').value.trim() || 'Colaborador(a)';
  state.profile.needs = $('profile-needs').value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
  state.profile.preference = $('profile-preference').value;
  renderNeeds();

  const status = $('profile-status');
  status.classList.remove('hidden');
  status.textContent = 'Perfil atualizado. As próximas interações serão personalizadas conforme suas necessidades e preferências.';
});

$('toggle-contrast').addEventListener('click', () => document.body.classList.toggle('high-contrast'));
$('toggle-font').addEventListener('click', () => document.body.classList.toggle('large-font'));

renderNeeds();
seedChat();
