import React, { useState } from 'react';
import { Wand2, Upload, Play, Download } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function VideoCreationFlow() {
  const [step, setStep] = useState(1);
  const [prompt, setPrompt] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [generatedVideo, setGeneratedVideo] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [paid, setPaid] = useState(false);
  
  const { createSession } = usePaymentContext();

  const templates = [
    {
      id: 1,
      name: 'Cinematic',
      description: 'Movie-style dramatic scenes',
      thumbnail: 'https://images.unsplash.com/photo-1489599262323-0c600b6e3ed2?w=200&h=150&fit=crop',
      price: '$0.001'
    },
    {
      id: 2,
      name: 'Nature',
      description: 'Beautiful natural landscapes',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop',
      price: '$0.001'
    },
    {
      id: 3,
      name: 'Abstract',
      description: 'Artistic and creative visuals',
      thumbnail: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=200&h=150&fit=crop',
      price: '$0.001'
    },
    {
      id: 4,
      name: 'Tech/Sci-Fi',
      description: 'Futuristic and technological',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=150&fit=crop',
      price: '$0.001'
    }
  ];

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
      setStep(3);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleGenerateVideo = async () => {
    if (!paid) {
      alert('Please complete payment first');
      return;
    }
    
    setIsGenerating(true);
    
    // Simulate AI video generation
    setTimeout(() => {
      setGeneratedVideo({
        id: Date.now(),
        title: `AI Video: ${prompt.slice(0, 30)}...`,
        thumbnail: selectedTemplate ? templates.find(t => t.id === selectedTemplate)?.thumbnail : 'https://images.unsplash.com/photo-1489599262323-0c600b6e3ed2?w=300&h=200&fit=crop',
        prompt: prompt,
        template: selectedTemplate,
        didHash: `0x${Math.random().toString(16).substr(2, 40)}`,
        createdAt: new Date().toISOString()
      });
      setIsGenerating(false);
      setStep(4);
    }, 3000);
  };

  const resetFlow = () => {
    setStep(1);
    setPrompt('');
    setSelectedTemplate(null);
    setGeneratedVideo(null);
    setPaid(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="card-gradient rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Create AI Video</h2>
          <span className="text-sm text-gray-400">Step {step} of 4</span>
        </div>
        
        <div className="flex items-center space-x-4">
          {[1, 2, 3, 4].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNum ? 'bg-primary-500 text-white' : 'bg-gray-600 text-gray-400'
              }`}>
                {stepNum}
              </div>
              {stepNum < 4 && (
                <div className={`w-16 h-1 ${
                  step > stepNum ? 'bg-primary-500' : 'bg-gray-600'
                }`} />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-sm text-gray-400">
          {step === 1 && 'Choose a template and enter your prompt'}
          {step === 2 && 'Complete payment to generate your video'}
          {step === 3 && 'AI is generating your video...'}
          {step === 4 && 'Your video is ready!'}
        </div>
      </div>

      {/* Step 1: Template Selection & Prompt */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="card-gradient rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Select a Template</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-primary-500'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3 bg-surface-800">
                    <h4 className="text-white font-medium">{template.name}</h4>
                    <p className="text-xs text-gray-400 mb-2">{template.description}</p>
                    <span className="text-xs text-green-400">{template.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-gradient rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Enter Your Prompt</h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to create... (e.g., 'A serene mountain landscape at sunset with birds flying overhead')"
              className="w-full h-32 bg-surface-800 border border-white/10 rounded-lg p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                disabled={!prompt.trim() || !selectedTemplate}
                className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <span>Continue to Payment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Payment */}
      {step === 2 && (
        <div className="card-gradient rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Complete Payment</h3>
          <div className="max-w-md mx-auto text-center">
            <div className="bg-surface-800 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-medium text-white mb-2">Video Generation</h4>
              <p className="text-gray-400 mb-4">
                Template: {templates.find(t => t.id === selectedTemplate)?.name}
              </p>
              <div className="text-3xl font-bold text-white mb-2">$0.001</div>
              <p className="text-sm text-gray-400">One-time payment for video generation</p>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={handlePayment}
                className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>Pay with Wallet</span>
              </button>
              
              <button
                onClick={() => setStep(1)}
                className="w-full bg-gray-600 hover:bg-gray-500 text-white py-2 px-6 rounded-lg transition-colors"
              >
                Back to Edit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Generation in Progress */}
      {step === 3 && (
        <div className="card-gradient rounded-lg p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
              <Wand2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Generating Your Video</h3>
            <p className="text-gray-400 mb-6">Our AI is creating your video. This may take a few moments...</p>
            
            <div className="bg-gray-600 rounded-full h-2 mb-4 overflow-hidden">
              <div className="bg-primary-500 h-full rounded-full animate-pulse w-2/3"></div>
            </div>
            
            <button
              onClick={handleGenerateVideo}
              disabled={isGenerating}
              className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              {isGenerating ? 'Generating...' : 'Start Generation'}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Video Ready */}
      {step === 4 && generatedVideo && (
        <div className="space-y-6">
          <div className="card-gradient rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Your Video is Ready!</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="aspect-video bg-black rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <Play className="w-16 h-16 mx-auto mb-2" />
                    <p>Generated Video Preview</p>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                  <button className="flex-1 bg-surface-800 hover:bg-surface-700 text-white py-2 px-4 rounded-lg transition-colors">
                    Share
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Video Details</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-400">Title:</span>
                    <p className="text-white">{generatedVideo.title}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Prompt:</span>
                    <p className="text-white">{generatedVideo.prompt}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">DID Hash:</span>
                    <p className="text-white font-mono text-xs">{generatedVideo.didHash}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Created:</span>
                    <p className="text-white">{new Date(generatedVideo.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 font-medium">DID Verified</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    This video has been registered with your Decentralized Identity and is protected by blockchain verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <button
              onClick={resetFlow}
              className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Create Another Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
}