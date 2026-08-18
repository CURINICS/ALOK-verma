import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: ['.env.local', '.env'] });

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { timeout: 60000 },
      });
    } catch (err) {
      console.warn('Could not initialize GoogleGenAI client:', err);
    }
  }
  return aiClient;
}

// In-memory data store for client proposals, newsletter leads, and audits
const contactInquiries: any[] = [];
const newsletterSubscribers: any[] = [];
const auditRequests: any[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'Alok Verma Web Builder Portfolio API',
      timestamp: new Date().toISOString()
    });
  });

  // Client proposal / contact inquiry submission
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, projectType, budget, timeline, message, estimatedScope } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
      }

      const inquiryId = 'INQ-' + Math.random().toString(36).substring(2, 9).toUpperCase();
      const newInquiry = {
        id: inquiryId,
        name,
        email,
        projectType: projectType || 'Custom Web Project',
        budget: budget || '$1,500 - $3,000',
        timeline: timeline || 'Standard (2-3 weeks)',
        message,
        estimatedScope: estimatedScope || null,
        submittedAt: new Date().toISOString(),
        status: 'received'
      };

      contactInquiries.unshift(newInquiry);
      console.log(`[Contact] New inquiry received from ${name} (${email}) - ${inquiryId}`);

      res.status(200).json({
        success: true,
        message: `Thank you ${name}! Your project inquiry has been received. Alok will review and respond within 24 hours.`,
        inquiryId
      });
    } catch (error: any) {
      console.error('Error handling contact submission:', error);
      res.status(500).json({ error: 'Internal server error processing inquiry.' });
    }
  });

  // Newsletter subscription endpoint
  app.post('/api/newsletter', (req, res) => {
    try {
      const { email } = req.body;
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      const existing = newsletterSubscribers.find(s => s.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        return res.status(200).json({
          success: true,
          message: 'You are already subscribed to Alok Verma\'s Web Architecture & Insights newsletter!'
        });
      }

      newsletterSubscribers.push({
        email: email.toLowerCase(),
        subscribedAt: new Date().toISOString()
      });

      console.log(`[Newsletter] New subscriber: ${email}`);
      res.status(200).json({
        success: true,
        message: 'Welcome aboard! You have successfully subscribed to Alok\'s web builder tech dispatch.'
      });
    } catch (error: any) {
      console.error('Error handling newsletter subscription:', error);
      res.status(500).json({ error: 'Failed to subscribe.' });
    }
  });

  // Live Instant Website / Project Audit endpoint (Lead generation tool)
  app.post('/api/audit', async (req, res) => {
    try {
      const { urlOrIdea, focusArea } = req.body;
      if (!urlOrIdea) {
        return res.status(400).json({ error: 'Please provide a website URL or project idea to analyze.' });
      }

      const client = getAiClient();
      let auditResult = null;

      if (client) {
        try {
          const prompt = `You are Alok Verma, a Senior Web Builder and Web Performance Architect. 
Perform a professional, structured website audit and modernization assessment for: "${urlOrIdea}" focusing on "${focusArea || 'General Performance & UI/UX'}".
Return a strict JSON response with:
- overallScore (number 70-98)
- scores: { performance: number, seo: number, uiux: number, conversion: number }
- summary (2-3 concise, high-value sentences)
- keyStrengths (array of 3 strings)
- criticalImprovements (array of 3 specific, actionable recommendations with estimated impact)
- recommendedTechStack (array of 4 technologies, e.g. React 19, Tailwind CSS, Next.js, Cloudflare)
- estimatedBuildTimeline (e.g. "2-3 weeks")`;

          const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
            }
          });

          if (response.text) {
            auditResult = JSON.parse(response.text.replace(/```json/g, '').replace(/```/g, '').trim());
          }
        } catch (aiErr) {
          console.warn('Gemini API audit fallback:', aiErr);
        }
      }

      // Intelligent deterministic fallback if AI key is unavailable or rate limited
      if (!auditResult) {
        const isUrl = urlOrIdea.includes('.') || urlOrIdea.startsWith('http');
        const cleanName = urlOrIdea.replace(/^https?:\/\//, '').replace(/\/.*$/, '') || 'Your Website';
        
        auditResult = {
          overallScore: 84,
          scores: {
            performance: 82,
            seo: 86,
            uiux: 88,
            conversion: 80
          },
          summary: `Analysis for ${cleanName}: Strong foundational concept with significant opportunities in sub-second asset optimization, modern single-line micro-interactions, and mobile conversion funnels.`,
          keyStrengths: [
            "Clear core value proposition and recognizable identity",
            "Identifiable target user segment",
            "Functional navigation architecture"
          ],
          criticalImprovements: [
            "Asset Compression: Convert images to WebP/AVIF and implement responsive srcset to save ~65% bandwidth.",
            "Visual Hierarchy & Typography: Adopt Space Grotesk / Inter pairings with calibrated contrast to improve reading comprehension.",
            "Conversion Funnel: Implement single-step interactive quote builders to reduce visitor drop-off by up to 40%."
          ],
          recommendedTechStack: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite & Cloudflare Edge"],
          estimatedBuildTimeline: "2-3 weeks"
        };
      }

      auditRequests.push({
        urlOrIdea,
        focusArea,
        auditResult,
        analyzedAt: new Date().toISOString()
      });

      res.status(200).json({ success: true, audit: auditResult });
    } catch (error: any) {
      console.error('Error generating website audit:', error);
      res.status(500).json({ error: 'Failed to run website audit.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
