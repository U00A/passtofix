/**
 * Lightweight, Vercel-friendly Semantic AI Engine
 * 
 * Instead of stuffing a 30MB Python ML binary into your Node.js server,
 * this hooks directly into the 100% FREE Hugging Face Inference API.
 * 
 * Requirements:
 * 1. Create a free account at huggingface.co
 * 2. Generate an Access Token
 * 3. Add `HUGGINGFACE_API_KEY=hf_your_token_here` to your `.env` and Vercel dashboard.
 */

// The exact same Semantic Model we were using locally, now freely hosted on HF's servers
const MODEL_CURL = 'https://api-inference.huggingface.co/pipeline/feature-extraction/sentence-transformers/all-MiniLM-L6-v2';

class EmbeddingEngine {
  /**
   * Fires the text off to Hugging Face, returning a 384-dimensional mathematical semantic vector 
   * instantly. Costs $0.00 and has zero Vercel overhead.
   */
  static async generateEmbedding(text: string): Promise<number[]> {
    const token = process.env.HUGGINGFACE_API_KEY;

    if (!token) {
      console.warn("⚠️ HUGGINGFACE_API_KEY is missing from environment variables!");
      console.warn("Generating a dummy zero-vector to prevent breaking the website.");
      // Fallback zero-vector just incase you haven't supplied the key yet
      return Array(384).fill(0);
    }

    try {
      const response = await fetch(MODEL_CURL, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: text,
          // Mandatory flag: If the model fell asleep on HF servers, tell the API to wake it up and wait
          options: { wait_for_model: true }
        }),
      });

      if (!response.ok) {
        throw new Error(`HF API Rejected the request: ${response.statusText}`);
      }
      
      const result = await response.json();
      return result as number[];
    } catch (error) {
      console.error("[Embedding Engine] Network breakdown communicating with Hugging Face:", error);
      return Array(384).fill(0);
    }
  }
}

export default EmbeddingEngine;
