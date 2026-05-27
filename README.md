# AI Model Cost Comparison

Compare AI API pricing across all major providers — right from your terminal.

```
npx ai-model-cost --tokens=100M --compare
```

## 🚀 Quick Start

```bash
# Compare all models for 100M tokens
npx ai-model-cost --tokens=100M --compare

# Check specific model pricing
npx ai-model-cost --model=deepseek-v4-flash

# See what it costs to run 1B tokens
npx ai-model-cost --tokens=1B --compare
```

## 📊 Example Output

```
╔══════════════════════════════════════════════════════════════╗
║  AI Model Cost Comparison — 100M tokens/month (60/40)       ║
╚══════════════════════════════════════════════════════════════╝

Rank   Provider       Model                          Input     Output    Monthly    vs GPT-5.5
────────────────────────────────────────────────────────────────────────────────────────────────
🥇     DeepSeek       DeepSeek V4 Flash (Official)   $0.07     $0.14     $9.72      93x cheaper
🥇     ModelHub       DeepSeek V4 Flash (ModelHub)   $0.15     $0.30     $21.00     43x cheaper
🥈     Google         Gemini 2.0 Flash               $0.10     $0.40     $22.00     41x cheaper
🥈     OpenAI         GPT-4o mini                    $0.15     $0.60     $33.00     27x cheaper
...
```

## 📋 Supported Models

- DeepSeek V4 Flash (Official + ModelHub)
- GPT-4o mini, GPT-5.5 (OpenAI)
- Claude Haiku 3.5, Claude Sonnet 4 (Anthropic)
- Gemini 2.0 Flash, Gemini 1.5 Pro (Google)
- DeepSeek Reasoner
- Qwen 2.5 Max (Alibaba)
- Llama 4 (Meta)
- Mistral Large 2

## 🔧 Usage

```
npx ai-model-cost                    # Show all models sorted by price
npx ai-model-cost --tokens=500M      # Calculate cost for 500M tokens
npx ai-model-cost --compare          # Compare all models side by side
npx ai-model-cost --model=deepseek   # Show a specific model
npx ai-model-cost --list             # List all available model keys
npx ai-model-cost --help             # Full help
```

## 💡 Why This Tool Exists

Most developers overpay for AI APIs. The difference between the most expensive and cheapest model can be **50x** — but the quality difference is often only 10-20%. This tool helps you make an informed decision before choosing a provider.

## 📝 Note

Prices change frequently. We strive to keep this updated, but always verify with providers for production workloads.

## 🔗 Related

- [ModelHub](https://modelhub-api.com) — One API for China's best AI models. $5 free credit.
- [Full blog comparison](https://modelhub-api.com/blog/cheapest-ai-api-2026) — Detailed analysis with use-case recommendations.

---

*Built for developers who care about cost efficiency.*
