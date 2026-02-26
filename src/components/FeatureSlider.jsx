import React, { useState, useEffect } from 'react';
import TalkingPoint from './TalkingPoint';

const talkingPoints = [
	{
		title: "Generative AI Synergy",
		desc: "Leverages hyper-scale Transformers to pre-compute your social interactions before you even think of them."
	},
	{
		title: "Neural Plugin Architecture",
		desc: "Seamlessly injects Vencord using a zero-shot inference engine, optimizing your Discord experience in real-time."
	},
	{
		title: "LLM-Optimized Interface",
		desc: "Mobile-first UI backported with swipe gestures powered by reinforcement learning from human feedback (RLHF)."
	},
	{
		title: "Retrieval-Augmented Customization",
		desc: "Apply RAG to your CSS themes for pixel-perfect alignment and autonomous aesthetic optimization."
	},
	{
		title: "Autonomous Self-Healing",
		desc: "Agentic CI/CD workflows proactively mitigate regressions using predictive analytics and vector-indexed bug tracking."
	}
];

const FeatureSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % talkingPoints.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % talkingPoints.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + talkingPoints.length) % talkingPoints.length);

  return (
    <div style={{ marginTop: '24px' }}>
      <h6 style={{ fontWeight: 500 }}>
        Quantum Features <span className="s m" style={{ fontSize: '1rem' }}>({currentIndex + 1}/{talkingPoints.length})</span>
      </h6>

      {/* Desktop Grid */}
      <div className="grid l">
        {talkingPoints.map((point, i) => (
          <div key={i} className="s12 m6 l4">
             <TalkingPoint title={point.title} desc={point.desc} />
          </div>
        ))}
      </div>

      {/* Mobile Slider */}
      <div className="s m">
        <TalkingPoint
          title={talkingPoints[currentIndex].title}
          desc={talkingPoints[currentIndex].desc}
        />
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button className="icon transparent primary-text" onClick={prev} style={{ width: '100%', backgroundColor: 'var(--surface-container-low)', boxShadow: 'var(--elevate1)' }}>
            <i>arrow_left</i>
          </button>
          <button className="icon transparent primary-text" onClick={next} style={{ width: '100%', backgroundColor: 'var(--surface-container-low)', boxShadow: 'var(--elevate1)' }}>
            <i>arrow_right</i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeatureSlider;
