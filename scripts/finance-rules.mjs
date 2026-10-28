const norm = (value) => String(value ?? '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toUpperCase();

export const PERSONAL_RULES = [

  // Merchant rules are purpose classifications, NOT independent proof of a paid invoice.
  // User-confirmed mapping of three bank debits posted on 2026-09-28.
  // Posting date and purpose are known; invoice competence is not confirmed.
  { id:'housing-condominium-regular-20260928', direction:'debit', containsAny:['CONDOM CONJ RES VALE PINHEIROS','CONDOMINIO CONJ RES VALE DOS PINHEIROS'], amount:504.62, amountTolerance:0.001, datePrefix:'2026-09-28', category:'Moradia', subcategory:'Condomínio Vale dos Pinheiros · mensalidade normal', confidence:'confirmed', note:'Maior valor dos três boletos, mensalidade normal, conforme confirmação expressa do usuário. Competência do boleto não verificada.' },
  { id:'housing-condominium-agreement-current-20260928', direction:'debit', containsAny:['CONDOM CONJ RES VALE PINHEIROS','CONDOMINIO CONJ RES VALE DOS PINHEIROS'], amount:359.35, amountTolerance:0.001, datePrefix:'2026-09-28', category:'Moradia', subcategory:'Condomínio Vale dos Pinheiros · parcela de acordo vigente', confidence:'confirmed', note:'Menor valor dos três boletos, referente ao acordo que continua previsto em outubro; valor atual do boleto não foi confirmado.' },
  { id:'housing-condominium-agreement-prior-20260928', direction:'debit', containsAny:['CONDOM CONJ RES VALE PINHEIROS','CONDOMINIO CONJ RES VALE DOS PINHEIROS'], amount:442.43, amountTolerance:0.001, datePrefix:'2026-09-28', category:'Moradia', subcategory:'Condomínio Vale dos Pinheiros · segunda parcela de acordo', confidence:'high', note:'Parcela de segundo acordo de setembro; não compõe os dois pagamentos recorrentes informados para outubro. Não inferir quitação do acordo.' },
  { id:'housing-condominium-vale', direction:'debit', containsAny:['CONDOM CONJ RES VALE PINHEIROS','CONDOMINIO CONJ RES VALE DOS PINHEIROS'], category:'Moradia', subcategory:'Condomínio Vale dos Pinheiros · tipo a conciliar', confidence:'high', note:'Um boleto pode corresponder à mensalidade normal ou a uma parcela de acordo. A estrutura mensal é registrada separadamente; não atribuir tipo, valor ou competência a este lançamento sem evidência individual.' },
  { id:'housing-comgas', direction:'debit', containsAny:['COMPANHIA DE GAS DE SP COMGAS','COMPANHIA DE GAS DE SAO PAULO COMGAS','COMGAS'], category:'Moradia', subcategory:'Gás / Comgás', confidence:'high' },
  { id:'housing-enel', direction:'debit', containsAny:['ENEL DISTRIBUICAO','ELETROPAULO'], category:'Moradia', subcategory:'Energia elétrica', confidence:'high' },
  { id:'vehicle-ppf-downpayment-20261014', direction:'debit', containsAny:['AP SOUND CENTRO AUTOMOTIVO'], amount:2000, amountTolerance:0.01, datePrefix:'2026-10-14', category:'Veículo extraordinário', subcategory:'Entrada do PPF · veículo', confidence:'confirmed', note:'Natureza extraordinária confirmada pelo usuário. Não incorporar a manutenção mensal recorrente.' },
  { id:'vehicle-centro-automotivo-pinz', direction:'debit', containsAny:['CENTRO AUTOMOTIVO PINZ'], category:'Veículo / operação', subcategory:'Serviço automotivo · natureza a detalhar', confidence:'high' },
  { id:'vehicle-renato-reparacao', direction:'debit', containsAny:['RENATO AZEVEDO MARTINS REPARACAO MECANICA'], category:'Veículo / operação', subcategory:'Reparação mecânica', confidence:'high' },
  { id:'transport-sem-parar', direction:'debit', containsAny:['SEM PARAR INSTITUICAO DE PAGAMENTO'], category:'Mobilidade', subcategory:'Sem Parar · composição da fatura a verificar', confidence:'high' },
  { id:'mobile-claro', direction:'debit', containsAny:['CLARO S A','CLARO S.A.'], category:'Telefonia', subcategory:'Claro / telefonia', confidence:'high' },
  { id:'telecom-rede-taboao', direction:'debit', containsAny:['REDE TABOAO TELECOM'], category:'Telefonia', subcategory:'Telecomunicações / internet', confidence:'high' },
  { id:'market-atacadao-cestto', direction:'debit', containsAny:['ATACADAO','CESTTO TABOAO','MERC PQ PINHEIROS','OXXO CASTE'], category:'Alimentação', subcategory:'Mercado / conveniência', confidence:'high' },
  { id:'food-bakeries-and-snacks', direction:'debit', containsAny:['PASTEIS MITANI','SORVETES LAC','MZCHURROS','SUPER DOCES MARINGA','NE VILLE PAES','PADARIA BELAS ARTES','LANCHONETEPRA'], category:'Alimentação', subcategory:'Lanches / padaria', confidence:'high' },
  { id:'medical-fm-servicos', direction:'debit', containsAny:['FM SERVICOS DE SAUDE'], category:'Saúde', subcategory:'Serviços de saúde', confidence:'high' },
  { id:'health-drogasil', direction:'debit', containsAny:['DROGASIL','FARMACIADOPOV'], category:'Saúde', subcategory:'Farmácia', confidence:'high' },
  { id:'food-conveniencias-sao', direction:'debit', containsAny:['CONVENIENCIASSAO'], category:'Alimentação', subcategory:'Conveniência', confidence:'high' },

  { id:'rent-lessandra', direction:'debit', containsAny:['MARIA LESSANDRA TORRES','LESSANDRA TORRES','ALESSANDRA'], amount:1250, amountTolerance:2, category:'Moradia', subcategory:'Aluguel', confidence:'confirmed', note:'Aluguel mensal: Pix de aproximadamente R$ 1.250 para Lessandra.' },
  { id:'emergency-reserve-transfer', direction:'debit', containsAny:['CAIXINHA','RESERVA DE EMERGENCIA','RESERVA EMERGENCIA','APLICACAO RDB','APLICAÇÃO RDB'], category:'Reserva', subcategory:'Reserva de emergência', assetTransfer:true, confidence:'confirmed', note:'Aporte para patrimônio; não é despesa de consumo.' },
  { id:'food-acai46', direction:'debit', containsAny:['ACAI 46','K46'], category:'Alimentação', subcategory:'Açaí / lanches', confidence:'confirmed' },
  { id:'food-99food', direction:'debit', containsAny:['99FOOD','99 FOOD'], category:'Alimentação', subcategory:'Delivery / refeição', confidence:'confirmed' },
  { id:'transport-uber-trip', direction:'debit', containsAny:['UBER *TRIP','UBER UBER *TRIP','TRIP HELP.U'], category:'Mobilidade', subcategory:'Transporte por app', confidence:'confirmed' },
  { id:'food-drinks', direction:'debit', containsAny:['BEBIDAS'], category:'Alimentação', subcategory:'Bebidas', confidence:'confirmed' },
  { id:'streaming-spotify', direction:'debit', containsAny:['SPOTIFY'], category:'Assinaturas', subcategory:'Streaming', confidence:'confirmed' },
  { id:'work-ai-openai', direction:'debit', containsAny:['OPENAI','CHATGPT'], category:'Assinaturas', subcategory:'IA / ChatGPT', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-anthropic', direction:'debit', containsAny:['ANTHROPIC','CLAUDE.AI','CLAUDE AI'], category:'Assinaturas', subcategory:'IA / Claude', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-perplexity', direction:'debit', containsAny:['PERPLEXITY'], category:'Assinaturas', subcategory:'IA / Pesquisa', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-gemini', direction:'debit', containsAny:['GEMINI','GOOGLE AI'], category:'Assinaturas', subcategory:'IA / Google', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-midjourney', direction:'debit', containsAny:['MIDJOURNEY'], category:'Assinaturas', subcategory:'IA / Imagem', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-manus', direction:'debit', containsAny:['MANUS AI'], category:'Assinaturas', subcategory:'IA / Agentes', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-magnific', direction:'debit', containsAny:['MAGNIFIC'], category:'Assinaturas', subcategory:'IA / Imagem', confidence:'confirmed', operationalTool:true },
  { id:'work-ai-elevenlabs', direction:'debit', containsAny:['ELEVENLABS'], category:'Assinaturas', subcategory:'IA / Voz', confidence:'confirmed', operationalTool:true },
  { id:'work-social-metricool', direction:'debit', containsAny:['METRICOOL'], category:'Assinaturas', subcategory:'Social media / analytics', confidence:'confirmed', operationalTool:true },
  { id:'work-design-canva', direction:'debit', containsAny:['CANVA'], category:'Assinaturas', subcategory:'Design / conteúdo', confidence:'confirmed', operationalTool:true },
  { id:'work-finance-banco-mcp', direction:'debit', containsAny:['BANCO MCP'], category:'Assinaturas', subcategory:'Financeiro / Open Finance', confidence:'confirmed', operationalTool:true },
  { id:'work-hosting-hostinger', direction:'debit', containsAny:['HOSTINGER'], category:'Assinaturas', subcategory:'Infraestrutura / hospedagem', confidence:'confirmed', operationalTool:true },
  { id:'work-cloud-google', direction:'debit', containsAny:['GOOGLE CLOUD'], category:'Assinaturas', subcategory:'Infraestrutura / cloud', confidence:'confirmed', operationalTool:true },
  { id:'work-storage-google-one', direction:'debit', containsAny:['GOOGLE ONE','GOOGLE G1AI10'], category:'Assinaturas', subcategory:'Cloud / armazenamento', confidence:'confirmed', operationalTool:true },
  { id:'work-software-microsoft', direction:'debit', containsAny:['MICROSOFT*STORE','MICROSOFT STORE'], category:'Assinaturas', subcategory:'Software / Microsoft', confidence:'confirmed', operationalTool:true },
  { id:'work-software-github', direction:'debit', containsAny:['GITHUB'], category:'Assinaturas', subcategory:'Ferramentas / desenvolvimento', confidence:'confirmed', operationalTool:true },
  { id:'streaming-youtube-premium', direction:'debit', containsAny:['YOUTUBEPREMIUM','GOOGLE YOUTUB','YOUTUBE PREMIUM'], category:'Assinaturas', subcategory:'Streaming / YouTube Premium', confidence:'confirmed' },
  { id:'streaming-amazon-prime', direction:'debit', containsAny:['AMAZONPRIMEBR','AMAZON PRIME'], category:'Assinaturas', subcategory:'Streaming / Amazon Prime', confidence:'confirmed' },
  { id:'membership-uber-one', direction:'debit', containsAny:['UBER *ONE MEMBERSHIP','UBER ONE MEMBERSHIP'], category:'Assinaturas', subcategory:'Mobilidade / Uber One', confidence:'confirmed' },
  { id:'food-sacolao', direction:'debit', containsAny:['SACOLAO'], category:'Alimentação', subcategory:'Hortifruti', confidence:'confirmed' },
  { id:'food-convenience', direction:'debit', containsAny:['CONVENIENCIA','CONVENIÊNCIA'], category:'Alimentação', subcategory:'Conveniência', confidence:'confirmed' },
  { id:'streaming-amazon-digital', direction:'debit', containsAny:['AMAZON.COM.BR DIGITAL','AMAZON DIGITAL'], category:'Assinaturas', subcategory:'Streaming / digital', confidence:'confirmed' },
  { id:'personal-care-barber', direction:'debit', containsAny:['BARBEARIA','OLD DUTCH'], category:'Cuidados pessoais', subcategory:'Barbearia', confidence:'confirmed' },
  { id:'health-wellhub', direction:'debit', containsAny:['WELLHUB','GYMPASS'], category:'Saúde', subcategory:'Academia', confidence:'confirmed' },
  { id:'health-gym', direction:'debit', containsAny:['ACADEMIA'], category:'Saúde', subcategory:'Academia', confidence:'confirmed' },
  { id:'health-pharmacy', direction:'debit', containsAny:['DROGASIL','DROGA RAIA','DROGARIA','FARMACIA','FARMÁCIA'], category:'Saúde', subcategory:'Farmácia', confidence:'confirmed' },
  { id:'health-dr-consulta', direction:'debit', containsAny:['DR. CONSULTA','DR CONSULTA'], category:'Saúde', subcategory:'Consulta / clínica', confidence:'confirmed' },
  { id:'debt-safra-entry-20260928', direction:'debit', containsAny:['SAFRA','SAFRAPAY'], amount:200, amountTolerance:0.01, datePrefix:'2026-09-28', category:'Dívidas', subcategory:'Safra · entrada do acordo', confidence:'confirmed', note:'Entrada do acordo Safra paga em 28/09/2026.' },
  { id:'debt-crefaz-settlement-20260928', direction:'debit', containsAny:['CREFAZ'], amount:29.54, amountTolerance:0.01, datePrefix:'2026-09-28', category:'Dívidas', subcategory:'Crefaz · quitação integral', confidence:'confirmed', note:'Quitação da Crefaz por R$ 29,54 em 28/09/2026.' },
  { id:'debt-arc4-installment-20260929', direction:'debit', containsAny:['ARC4','SUPER SIM','SUPERSIM'], amount:150.25, amountTolerance:0.01, datePrefix:'2026-09-29', category:'Dívidas', subcategory:'ARC4 · parcela 1/12', confidence:'confirmed', note:'Parcela 1/12 do acordo ARC4 paga em 29/09/2026.' },
  { id:'work-99-specific-20260915', direction:'credit', containsAny:['CARLOS HENRICO AMARAL DE ASSIS'], amount:81.39, amountTolerance:0.01, datePrefix:'2026-09-15', category:'Receita de trabalho', subcategory:'99', workIncome:true, workSource:'99', confidence:'confirmed', note:'Transferência de R$ 81,39 confirmada pelo usuário como repasse da 99.' },
];

const MCP_CATEGORY_MAP = [
  { keys:['RENT','ALUGUEL'], category:'Moradia', subcategory:'Aluguel' },
  { keys:['HOUSING','HOME','MORADIA'], category:'Moradia' },
  { keys:['GROCER','SUPERMARKET','SUPERMERC','HORTIFRUT'], category:'Alimentação', subcategory:'Mercado / hortifruti' },
  { keys:['FOOD','DRINK','RESTAURANT','ALIMENT'], category:'Alimentação' },
  { keys:['DIGITAL SERVICE','SUBSCRIPTION','STREAMING'], category:'Assinaturas', subcategory:'Digital / streaming' },
  { keys:['PERSONAL CARE','BEAUTY','BARBER'], category:'Cuidados pessoais' },
  { keys:['HEALTH','MEDICAL','PHARMACY','PHARMAC','SAUDE'], category:'Saúde' },
  { keys:['GYM','FITNESS'], category:'Saúde', subcategory:'Academia / fitness' },
  { keys:['FUEL','GAS STATION','COMBUST'], category:'Combustível' },
  { keys:['AUTOMOTIVE','CAR SERVICE','VEHICLE'], category:'Veículo / operação' },
  { keys:['TRANSPORTATION','TRANSPORT','RIDE HAILING','TAXI'], category:'Mobilidade' },
  { keys:['BANK FEE','BANKING FEE','TARIFA'], category:'Tarifas financeiras' },
  { keys:['EDUCATION','EDUCACAO'], category:'Educação' },
  { keys:['SHOPPING','RETAIL'], category:'Compras' },
  { keys:['ENTERTAINMENT','LEISURE','LAZER'], category:'Lazer' },
  { keys:['INVESTMENT','INVESTIMENTO','APPLICATION','APLICACAO'], category:'Reserva', subcategory:'Investimentos', assetTransfer:true },
  { keys:['CREDIT CARD PAYMENT','CARD PAYMENT','PAGAMENTO DE FATURA','PAGAMENTO FATURA'], category:'Pagamento de cartão', cardPayment:true },
];

export function flattenSearchText(value, maxDepth = 4) {
  const parts=[]; const seen=new WeakSet();
  const visit=(current,depth)=>{ if(current==null||depth>maxDepth)return; if(['string','number','boolean'].includes(typeof current)){parts.push(String(current));return;} if(typeof current!=='object'||seen.has(current))return; seen.add(current); if(Array.isArray(current)){for(const item of current.slice(0,50))visit(item,depth+1);return;} for(const [key,item] of Object.entries(current)){if(/token|secret|password|credential|reconnect_url/i.test(key))continue;visit(item,depth+1);} };
  visit(value,0); return norm(parts.join(' '));
}
export function categoryFromMcp(rawCategory){const source=norm(rawCategory);if(!source)return null;for(const mapping of MCP_CATEGORY_MAP){if(mapping.keys.some((key)=>source.includes(norm(key))))return {...mapping,confidence:'provider',classificationSource:'mcp-category'};}return null;}
export function matchPersonalRule(transaction,searchText){const direction=transaction.direction;const amount=Number(transaction.amount||0);const date=String(transaction.date||'');for(const rule of PERSONAL_RULES){if(rule.direction&&rule.direction!==direction)continue;if(rule.datePrefix&&!date.startsWith(rule.datePrefix))continue;if(Number.isFinite(rule.amount)){const tolerance=Number(rule.amountTolerance??0.01);if(Math.abs(amount-rule.amount)>tolerance)continue;}if(rule.containsAny?.length&&!rule.containsAny.some((needle)=>searchText.includes(norm(needle))))continue;return {...rule,classificationSource:`personal:${rule.id}`};}return null;}
export function normalizeRuleText(value){return norm(value);}
