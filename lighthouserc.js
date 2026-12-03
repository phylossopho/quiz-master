module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:3001/'],
      numberOfRuns: 1,
      settings: {
        chromeFlags: '--incognito --headless=new'
      }
    },
    assert: {
      assertions: {
        'categories:accessibility': ['warn', { minScore: 0.9 }],
        'categories:performance': ['warn', { minScore: 0.7 }],
        'categories:pwa': 'off'
      }
    },
    upload: {
      target: 'filesystem'
    }
  }
};