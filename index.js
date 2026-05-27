#!/usr/bin/env node

/**
 * ai-model-cost — Compare AI API pricing across all major providers
 * 
 * Usage: npx ai-model-cost --tokens=100M --compare
 *        npx ai-model-cost --model=deepseek-v4-flash
 *        npx ai-model-cost --help
 */

const models = {
  // 🥇 Budget tier
  'deepseek-v4-flash-official': {
    name: 'DeepSeek V4 Flash (Official)',
    provider: 'DeepSeek',
    input: 0.07,
    output: 0.14,
    note: 'Requires Chinese phone + payment. Best raw price.',
  },
  'deepseek-v4-flash': {
    name: 'DeepSeek V4 Flash (ModelHub)',
    provider: 'ModelHub',
    input: 0.15,
    output: 0.30,
    note: 'Global access, OpenAI-compatible, $5 free credit',
    url: 'https://modelhub-api.com',
  },
  'gemini-2.0-flash': {
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    input: 0.10,
    output: 0.40,
    note: 'Great for long context, 1M+ token window',
  },
  'gpt-4o-mini': {
    name: 'GPT-4o mini',
    provider: 'OpenAI',
    input: 0.15,
    output: 0.60,
    note: 'Zero migration from GPT-5.5 ecosystem',
  },
  'deepseek-reasoner': {
    name: 'DeepSeek Reasoner',
    provider: 'DeepSeek',
    input: 0.35,
    output: 0.70,
    note: 'Best for complex reasoning, approaches GPT-5.5 level',
  },
  'qwen-2.5-max': {
    name: 'Qwen 2.5 Max',
    provider: 'Alibaba',
    input: 0.25,
    output: 0.50,
    note: "China's best general purpose model",
  },
  'llama-4': {
    name: 'Llama 4 (Together)',
    provider: 'Meta / Together',
    input: 0.20,
    output: 0.20,
    note: 'Open-source, good for fine-tuning',
  },
  'claude-haiku-3.5': {
    name: 'Claude Haiku 3.5',
    provider: 'Anthropic',
    input: 0.80,
    output: 4.00,
    note: 'Best value from Anthropic, great for careful reasoning',
  },
  'gemini-1.5-pro': {
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    input: 1.25,
    output: 5.00,
    note: 'Premium Google, 1M+ context',
  },
  'mistral-large-2': {
    name: 'Mistral Large 2',
    provider: 'Mistral',
    input: 2.00,
    output: 6.00,
    note: 'European alternative, good for multilingual',
  },
  'claude-sonnet-4': {
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    input: 3.00,
    output: 15.00,
    note: 'Top-tier reasoning and safety',
  },
  'gpt-5.5': {
    name: 'GPT-5.5',
    provider: 'OpenAI',
    input: 5.00,
    output: 15.00,
    note: 'Best overall quality. Most expensive.',
  },
};

const args = process.argv.slice(2);

// Parse flags
const help = args.includes('--help') || args.includes('-h');
const compare = args.includes('--compare') || args.includes('-c');
const listOnly = args.includes('--list') || args.includes('-l');

const tokensArg = args.find(a => a.startsWith('--tokens=')) || args.find(a => a.startsWith('-t='));
const modelArg = args.find(a => a.startsWith('--model='));

// Parse token count
function parseTokens(str) {
  if (!str) return 1; // default 1M
  const val = str.replace(/[^0-9.]/g, '');
  const num = parseFloat(val);
  if (str.includes('B')) return num * 1000;
  if (str.includes('M')) return num;
  return num;
}

function fmtPrice(p) { return '$' + p.toFixed(2); }

// Cost: per M tokens, 60% in / 40% out
function blendedCostPerM(model) {
  return model.input * 0.6 + model.output * 0.4;
}

function monthlyCost(model, tokensM) {
  return blendedCostPerM(model) * tokensM;
}

if (help) {
  console.log(`
  ai-model-cost — Compare AI API pricing

  Usage:
    npx ai-model-cost                    Show all models sorted by price
    npx ai-model-cost --model=deepseek   Show pricing for a specific model
    npx ai-model-cost --tokens=100M      Calculate cost for 100M tokens
    npx ai-model-cost --compare          Compare all models side by side
    npx ai-model-cost -t=1B -c           Compare all models at 1B tokens
    npx ai-model-cost --list             List all available model keys

  Examples:
    npx ai-model-cost --model=gpt-5.5 --tokens=100M
    npx ai-model-cost --tokens=500M --compare
  `);
  process.exit(0);
}

if (listOnly) {
  console.log('\nAvailable models:');
  Object.entries(models).forEach(([key, m]) => {
    console.log('  ' + key.padEnd(35) + m.name);
  });
  process.exit(0);
}

const tokensM = parseTokens(tokensArg?.split('=')[1]);

let targetModels = Object.entries(models);
if (modelArg) {
  const key = modelArg.split('=')[1];
  if (models[key]) {
    targetModels = [[key, models[key]]];
  } else {
    console.error('Model "' + key + '" not found. Use --list to see all.');
    process.exit(1);
  }
}

// Sort by blended cost
targetModels.sort((a, b) => blendedCostPerM(a[1]) - blendedCostPerM(b[1]));

const unit = tokensM >= 1000 ? (tokensM / 1000).toFixed(1) + 'B' : tokensM + 'M';

console.log('\n╔══════════════════════════════════════════════════════════════════════╗');
console.log('║  AI Model Cost Comparison — ' + unit + ' tokens/month (60/40 in/out)        ║');
console.log('╚══════════════════════════════════════════════════════════════════════╝\n');

const header = 'Rank   Provider       Model                          Input     Output    Monthly    vs GPT-5.5';
console.log(header);
console.log('─'.repeat(header.length));

const gpt55Monthly = monthlyCost(models['gpt-5.5'], tokensM);

targetModels.forEach(([key, m], i) => {
  const cost = monthlyCost(m, tokensM);
  const isGpt = key === 'gpt-5.5';
  const savings = isGpt ? '-' : (gpt55Monthly / cost).toFixed(0);

  const rank = isGpt ? '' : i === 0 ? '🥇' : i < 3 ? '🥈' : i < 5 ? '🥉' : String(i + 1).padEnd(2);

  const row = String(rank).padEnd(6) +
    m.provider.padEnd(14) +
    m.name.padEnd(30) +
    fmtPrice(m.input).padEnd(9) +
    fmtPrice(m.output).padEnd(9) +
    fmtPrice(cost).padEnd(10) +
    (isGpt ? '—' : savings + 'x cheaper');

  console.log(row);

  if (i === 0) {
    console.log('       → Best value  ' + m.note + (m.url ? ' ' + m.url : ''));
  }
});

console.log('');
console.log('💡 Comparison assumes 60% input / 40% output token mix.');
console.log('   Prices as of May 2026. Always verify with providers.');
console.log('   Built with ❤️ — data from https://modelhub-api.com');
