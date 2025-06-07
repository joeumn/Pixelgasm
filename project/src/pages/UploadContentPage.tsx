import React, { useState } from 'react';
import { Upload, Camera, Image, Video, FileText, Tag, DollarSign, Settings, Eye, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const UploadContentPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [uploadType, setUploadType] = useState<'video' | 'photo' | 'live'>('video');
  const [uploadStep, setUploadStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [],
    category: '',
    price: '',
    isPremium: false,
    isPublic: true,
    thumbnail: null,
    contentFile: null,
    duration: '',
    quality: '1080p'
  });
  const [dragActive, setDragActive] = useState(false);

  const categories = [
    'Solo Performance', 'Couples Content', 'Artistic/Creative', 
    'Interactive/Gaming', 'Behind the Scenes', 'Educational'
  ];

  const suggestedTags = [
    'artistic', 'sensual', 'interactive', 'premium', 'exclusive', 
    'live', 'request', 'special', 'new', 'popular'
  ];

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Please Sign In</h2>
          <button
            onClick={() => setCurrentPage('sign-in')}
            className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (!currentUser.isCreator) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Creator Account Required</h2>
          <p className="text-white/60 mb-6">You need a creator account to upload content.</p>
          <button
            onClick={() => setCurrentPage('upgrade-creator')}
            className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-purple-600 transition-all"
          >
            Become a Creator
          </button>
        </div>
      </div>
    );
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    setFormData(prev => ({ ...prev, contentFile: file }));
    setUploadStep(2);
  };

  const addTag = (tag: string) => {
    if (!formData.tags.includes(tag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
  };

  const renderUploadStep = () => (
    <div className="space-y-8">
      {/* Upload Type Selection */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Content Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { type: 'video', label: 'Video Content', icon: Video, description: 'Upload pre-recorded videos' },
            { type: 'photo', label: 'Photo Set', icon: Image, description: 'Upload photo galleries' },
            { type: 'live', label: 'Schedule Live', icon: Camera, description: 'Schedule a live stream' }
          ].map(({ type, label, icon: Icon, description }) => (
            <button
              key={type}
              onClick={() => setUploadType(type as any)}
              className={`p-6 rounded-xl border-2 transition-all text-center ${
                uploadType === type
                  ? 'border-pink-500 bg-pink-500/10'
                  : 'border-slate-600 bg-slate-700 hover:border-slate-500'
              }`}
            >
              <Icon className="w-12 h-12 mx-auto mb-4 text-pink-400" />
              <h4 className="text-white font-semibold mb-2">{label}</h4>
              <p className="text-white/60 text-sm">{description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* File Upload Area */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Upload File</h3>
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            dragActive
              ? 'border-pink-500 bg-pink-500/10'
              : 'border-slate-600 bg-slate-700 hover:border-slate-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-16 h-16 text-pink-400 mx-auto mb-4" />
          <h4 className="text-white font-semibold text-xl mb-2">
            {uploadType === 'video' ? 'Upload Video' : uploadType === 'photo' ? 'Upload Photos' : 'Schedule Live Stream'}
          </h4>
          <p className="text-white/60 mb-6">
            Drag and drop your files here, or click to browse
          </p>
          <div className="space-y-2 text-white/50 text-sm">
            {uploadType === 'video' && (
              <>
                <p>Supported formats: MP4, MOV, AVI</p>
                <p>Maximum file size: 2GB</p>
                <p>Recommended: 1080p, 60fps</p>
              </>
            )}
            {uploadType === 'photo' && (
              <>
                <p>Supported formats: JPG, PNG, WEBP</p>
                <p>Maximum file size: 50MB per image</p>
                <p>Recommended: High resolution</p>
              </>
            )}
          </div>
          <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all mt-6">
            Choose Files
          </button>
        </div>
      </div>
    </div>
  );

  const renderDetailsStep = () => (
    <div className="space-y-8">
      {/* Content Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter a compelling title for your content"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              required
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your content to attract viewers..."
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none"
              rows={4}
            />
            <p className="text-white/60 text-sm mt-1">{formData.description.length}/500 characters</p>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-6">
          {/* Tags */}
          <div>
            <label className="block text-white font-semibold mb-2">Tags</label>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => removeTag(tag)}
                      className="text-white/80 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div>
                <p className="text-white/60 text-sm mb-2">Suggested tags:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTags.filter(tag => !formData.tags.includes(tag)).map((tag) => (
                    <button
                      key={tag}
                      onClick={() => addTag(tag)}
                      className="bg-slate-600 text-white/80 px-3 py-1 rounded-full text-sm hover:bg-slate-500 transition-colors"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <label className="block text-white font-semibold mb-2">Pricing</label>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="pricing"
                  checked={!formData.isPremium}
                  onChange={() => setFormData(prev => ({ ...prev, isPremium: false, price: '' }))}
                  className="text-pink-600 focus:ring-pink-500"
                />
                <span className="text-white">Free for all users</span>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="pricing"
                  checked={formData.isPremium}
                  onChange={() => setFormData(prev => ({ ...prev, isPremium: true }))}
                  className="text-pink-600 focus:ring-pink-500"
                />
                <span className="text-white">Premium content</span>
              </div>
              {formData.isPremium && (
                <div className="ml-6">
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="Price in tokens"
                    className="w-32 bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
                  />
                  <span className="text-white/60 ml-2">tokens</span>
                </div>
              )}
            </div>
          </div>

          {/* Visibility */}
          <div>
            <label className="block text-white font-semibold mb-2">Visibility</label>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="visibility"
                  checked={formData.isPublic}
                  onChange={() => setFormData(prev => ({ ...prev, isPublic: true }))}
                  className="text-pink-600 focus:ring-pink-500"
                />
                <span className="text-white">Public - Visible to all users</span>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="visibility"
                  checked={!formData.isPublic}
                  onChange={() => setFormData(prev => ({ ...prev, isPublic: false }))}
                  className="text-pink-600 focus:ring-pink-500"
                />
                <span className="text-white">Subscribers only</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreviewStep = () => (
    <div className="space-y-8">
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Content Preview</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-slate-600 rounded-lg aspect-video flex items-center justify-center mb-4">
              <div className="text-center">
                <Video className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">Preview will appear here</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-white font-semibold mb-2">Title</h4>
              <p className="text-white/80">{formData.title || 'Untitled Content'}</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-2">Description</h4>
              <p className="text-white/80">{formData.description || 'No description provided'}</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-2">Category</h4>
              <p className="text-white/80">{formData.category || 'No category selected'}</p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span key={tag} className="bg-pink-600 text-white px-2 py-1 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-2">Pricing</h4>
              <p className="text-white/80">
                {formData.isPremium ? `Premium - ${formData.price} tokens` : 'Free'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Upload Content</h1>
          <p className="text-white/70 text-lg">Share your content with your audience</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { step: 1, label: 'Upload' },
              { step: 2, label: 'Details' },
              { step: 3, label: 'Preview' }
            ].map(({ step, label }) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    uploadStep >= step
                      ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                      : 'bg-slate-700 text-white/60'
                  }`}
                >
                  {step}
                </div>
                <span className={`ml-2 font-semibold ${uploadStep >= step ? 'text-white' : 'text-white/60'}`}>
                  {label}
                </span>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-4 ${uploadStep > step ? 'bg-gradient-to-r from-pink-600 to-cyan-600' : 'bg-slate-700'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-slate-800 rounded-xl p-8">
          {uploadStep === 1 && renderUploadStep()}
          {uploadStep === 2 && renderDetailsStep()}
          {uploadStep === 3 && renderPreviewStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-8 border-t border-slate-700">
            <button
              onClick={() => setUploadStep(Math.max(1, uploadStep - 1))}
              disabled={uploadStep === 1}
              className="bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {uploadStep < 3 ? (
              <button
                onClick={() => setUploadStep(uploadStep + 1)}
                disabled={uploadStep === 1 && !formData.contentFile}
                className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => {
                  // Handle upload submission
                  setCurrentPage('creator-hub');
                }}
                className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all"
              >
                Publish Content
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadContentPage;