import { useState } from 'react';
import VideoPlayer from './components/VideoPlayer';
import NavigationLayer from './components/NavigationLayer';
import BottomNav from './components/BottomNav';
import ApartmentOverlay from './components/ApartmentOverlay';
import { useTourState } from './hooks/useTourState';
import { videoObjects } from './data/tourData';
import './App.css';

function App() {
  const { currentNode, isTransitioning, navigateToNode, startTransition, endTransition } = useTourState();
  const [showApartmentOverlay, setShowApartmentOverlay] = useState(false);
  const [transitionVideo, setTransitionVideo] = useState(null);

  const currentConfig = videoObjects[currentNode] || videoObjects['Home_obj'];

  const handleNavigate = (targetNode, videoTransition) => {
    if (targetNode === 'open_floor_plan') {
      setShowApartmentOverlay(true);
      return;
    }

    startTransition();
    
    if (videoTransition === 'black_fadeout') {
      // Handle black fadeout transition
      setTransitionVideo(null);
      setTimeout(() => {
        navigateToNode(targetNode);
        endTransition();
      }, 500);
    } else if (Array.isArray(videoTransition)) {
      // Handle multiple video transitions
      playVideoSequence(videoTransition, targetNode);
    } else if (videoTransition) {
      // Handle single video transition
      setTransitionVideo(videoTransition);
    } else {
      navigateToNode(targetNode);
      endTransition();
    }
  };

  const playVideoSequence = (videos, targetNode) => {
    let currentIndex = 0;
    
    const playNext = () => {
      if (currentIndex < videos.length) {
        const video = videos[currentIndex];
        const videoSrc = typeof video === 'string' ? video : video.src;
        setTransitionVideo(videoSrc);
        currentIndex++;
      } else {
        navigateToNode(targetNode);
        endTransition();
      }
    };

    playNext();
  };

  const handleTransitionEnd = () => {
    endTransition();
  };

  const handleHomeClick = () => {
    handleNavigate('Home_obj', 'black_fadeout');
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="App">
      <VideoPlayer
        currentVideo={transitionVideo}
        idleVideo={currentConfig.idle_video_transition}
        onTransitionEnd={handleTransitionEnd}
      />

      {/* Persistent Controls */}
      <div className="persistent-controls">
        <button 
          id="persistent-home-button" 
          className="persistent-button"
          onClick={handleHomeClick}
        >
          <i className="fa-solid fa-home" style={{ color: '#f2f2f2' }}></i>
        </button>
        <button 
          id="persistent-fullscreen-button" 
          className="persistent-button"
          onClick={handleFullscreen}
        >
          <i className="fa-solid fa-expand" style={{ color: '#f2f2f2' }}></i>
        </button>
      </div>

      {/* Navigation Buttons */}
      {currentConfig.buttonConfig && !showApartmentOverlay && (
        <NavigationLayer
          buttonConfig={currentConfig.buttonConfig}
          onNavigate={handleNavigate}
        />
      )}

      {/* Bottom Navigation */}
      {currentConfig.bottom_nav && !showApartmentOverlay && (
        <BottomNav onNavigate={handleNavigate} visible={true} />
      )}

      {/* Apartment Overlay */}
      <ApartmentOverlay
        isOpen={showApartmentOverlay}
        onClose={() => setShowApartmentOverlay(false)}
      />
    </div>
  );
}

export default App;
