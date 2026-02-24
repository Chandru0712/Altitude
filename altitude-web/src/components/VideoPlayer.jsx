import { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';

const VideoPlayer = ({ 
  currentVideo, 
  idleVideo, 
  onTransitionEnd 
}) => {
  const videoRef = useRef(null);
  const loadedSrcRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const targetSrc = currentVideo || idleVideo;
    
    if (!targetSrc) return;

    const fullPath = `/${targetSrc}`;
    
    // Only update if the src has changed
    if (loadedSrcRef.current === fullPath) return;
    
    loadedSrcRef.current = fullPath;
    video.src = fullPath;
    video.loop = !currentVideo; // Loop only for idle videos
    
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.error('Error playing video:', error);
      });
    }

    // Handle transition end
    if (currentVideo && onTransitionEnd) {
      const handleEnded = () => {
        video.removeEventListener('ended', handleEnded);
        onTransitionEnd();
      };
      video.addEventListener('ended', handleEnded);
      
      return () => {
        video.removeEventListener('ended', handleEnded);
      };
    }
  }, [currentVideo, idleVideo, onTransitionEnd]);

  return (
    <div className="background">
      <video
        ref={videoRef}
        id="background-video"
        className="background-video"
        autoPlay
        muted
        playsInline
        style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover',
          top: 0,
          left: 0
        }}
      />
    </div>
  );
};

VideoPlayer.propTypes = {
  currentVideo: PropTypes.string,
  idleVideo: PropTypes.string,
  onTransitionEnd: PropTypes.func,
};

export default VideoPlayer;
