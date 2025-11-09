const VideoPlayer = ({ videoUrl, onEnded }) => {
  // Check if it's a YouTube URL
  const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');
  
  if (isYouTube) {
    // Extract video ID from YouTube URL
    let videoId = '';
    if (videoUrl.includes('embed/')) {
      videoId = videoUrl.split('embed/')[1].split('?')[0];
    } else if (videoUrl.includes('watch?v=')) {
      videoId = videoUrl.split('watch?v=')[1].split('&')[0];
    } else if (videoUrl.includes('youtu.be/')) {
      videoId = videoUrl.split('youtu.be/')[1].split('?')[0];
    }
    
    return (
      <div className="video-player aspect-w-16 aspect-h-9">
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => {
            // YouTube doesn't provide easy onEnded callback for embeds
            // We'll handle completion through the lesson completion button
          }}
        ></iframe>
      </div>
    );
  }
  
  // For regular video files
  return (
    <div className="video-player">
      <video 
        controls 
        onEnded={onEnded}
        key={videoUrl}
        className="w-full h-96"
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;