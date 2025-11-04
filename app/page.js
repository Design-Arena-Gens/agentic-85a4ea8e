'use client';

import { useState } from 'react';

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '50px',
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          Why Sora 2 is Good
        </h1>

        <p style={{
          fontSize: '1.3rem',
          color: '#666',
          textAlign: 'center',
          marginBottom: '50px',
          lineHeight: '1.6'
        }}>
          OpenAI's breakthrough AI video generation model
        </p>

        <div style={{
          display: 'grid',
          gap: '30px',
          marginBottom: '40px'
        }}>
          <Feature
            title="🎬 Native Audio Generation"
            description="Sora 2 generates synchronized dialogue, sound effects, and background ambience directly alongside visuals. No need to add audio in post-production - the model creates realistic, context-aware audio that matches the video perfectly."
          />

          <Feature
            title="⚡ Improved Physics & Realism"
            description="Understanding of weight, balance, object permanence, and cause-and-effect. Objects interact realistically, movements are natural, and the physical world behaves as it should - a massive leap from previous AI video models."
          />

          <Feature
            title="🎭 Cameo Feature"
            description="Insert yourself, friends, or any object into Sora-generated environments with accurate appearance and voice. Upload a video and Sora 2 seamlessly integrates real-world elements into AI-generated scenes."
          />

          <Feature
            title="🎯 Enhanced Control & Steerability"
            description="Follows complex user prompts with high fidelity across multiple shots. Maintain consistent characters, lighting, and world state throughout your video - clothing colors stay the same, scenes remain coherent."
          />

          <Feature
            title="🎨 Multi-Shot Consistency"
            description="Create professional videos with multiple shots that maintain visual and narrative consistency. Characters, settings, and styling remain uniform throughout, enabling true storytelling capabilities."
          />

          <Feature
            title="📱 Social App Integration"
            description="New iOS app lets you create, remix, and discover videos in a TikTok-style feed. Share your creations, remix others' work, and explore what the community is building with Sora 2."
          />

          <Feature
            title="🚀 Production-Ready Quality"
            description="The leap from Sora 1 to Sora 2 transforms it from a research prototype into a tool creators can actually use professionally. Generate videos up to 20 seconds at 1080p resolution with cinematic quality."
          />

          <Feature
            title="🎬 Professional Capabilities"
            description="Create videos with complex camera movements, dynamic lighting, multiple characters, and sophisticated scene transitions - all from text prompts. Unprecedented control over style and composition."
          />
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '40px',
          borderRadius: '15px',
          color: 'white',
          marginTop: '50px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            The Bottom Line
          </h2>
          <p style={{
            fontSize: '1.2rem',
            lineHeight: '1.8',
            textAlign: 'center',
            margin: '0'
          }}>
            Sora 2 represents a quantum leap in AI video generation. With native audio, realistic physics,
            character consistency, and user-friendly controls, it's the first AI video model that moves
            beyond experimental demos to become a genuinely useful creative tool. The combination of
            technical improvements and social features makes it accessible to both professionals and casual creators.
          </p>
        </div>

        <div style={{
          marginTop: '50px',
          padding: '30px',
          background: '#f8f9fa',
          borderRadius: '15px',
          borderLeft: '5px solid #667eea'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            marginBottom: '15px',
            color: '#333'
          }}>
            Key Improvements Over Sora 1
          </h3>
          <ul style={{
            fontSize: '1.1rem',
            lineHeight: '2',
            color: '#555'
          }}>
            <li><strong>Audio:</strong> Native synchronized sound vs. silent videos</li>
            <li><strong>Physics:</strong> Realistic interactions vs. physics glitches</li>
            <li><strong>Control:</strong> Multi-shot consistency vs. random outputs</li>
            <li><strong>Integration:</strong> Real-world cameos vs. purely synthetic</li>
            <li><strong>Accessibility:</strong> Social app platform vs. research demo</li>
          </ul>
        </div>

        <footer style={{
          marginTop: '50px',
          textAlign: 'center',
          color: '#999',
          fontSize: '0.9rem'
        }}>
          <p>Information compiled from OpenAI announcements and technology reports</p>
          <p style={{ marginTop: '10px' }}>Last updated: January 2025</p>
        </footer>
      </div>
    </main>
  )
}

function Feature({ title, description }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        padding: '30px',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        borderRadius: '15px',
        transition: 'transform 0.3s ease',
        cursor: 'pointer',
        border: `2px solid ${isHovered ? '#667eea' : 'transparent'}`,
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3 style={{
        fontSize: '1.5rem',
        marginBottom: '15px',
        color: '#333'
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: '1.1rem',
        color: '#555',
        lineHeight: '1.7',
        margin: '0'
      }}>
        {description}
      </p>
    </div>
  )
}
