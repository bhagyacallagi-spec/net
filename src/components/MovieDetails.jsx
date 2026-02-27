import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { APIService } from '../services/APIService';
import VideoPlayer from './VideoPlayer/VideoPlayer';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  background: #111;
  border-radius: 10px;
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  color: white;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: #e50914;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 20px;
  cursor: pointer;
  z-index: 1001;
  
  &:hover {
    background: #f40612;
  }
`;

const MovieHeader = styled.div`
  position: relative;
  height: 300px;
  background-size: cover;
  background-position: center;
  border-radius: 10px 10px 0 0;
`;

const HeaderOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.9));
  padding: 30px;
`;

const MovieInfo = styled.div`
  padding: 30px;
`;

const MovieTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 15px;
  color: #fff;
`;

const MovieOverview = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 20px;
  color: #ddd;
`;

const MovieDetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
`;

const DetailItem = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 5px;
`;

const DetailLabel = styled.div`
  font-size: 0.9rem;
  color: #aaa;
  margin-bottom: 5px;
`;

const DetailValue = styled.div`
  font-size: 1.1rem;
  color: #fff;
  font-weight: bold;
`;

const PlayButton = styled.button`
  background: #e50914;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.2rem;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 15px;
  font-weight: bold;
  
  &:hover {
    background: #f40612;
    transform: scale(1.05);
  }
`;

const AddToListButton = styled.button`
  background: rgba(255, 255, 255, 0.3);
  color: white;
  border: 2px solid white;
  padding: 15px 30px;
  font-size: 1.2rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  
  &:hover {
    background: rgba(255, 255, 255, 0.5);
  }
`;

const MovieDetails = ({ movie, onClose }) => {
  const [movieDetails, setMovieDetails] = useState(movie);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // Fetch additional details if not already present
        if (movie.id && !movie.runtime) {
          const details = await APIService.fetchMovieDetails(movie.id);
          setMovieDetails(prev => ({ ...prev, ...details }));
        }
      } catch (error) {
        console.error('Error fetching movie details:', error);
      }
    };

    fetchMovieDetails();
  }, [movie]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatRating = (rating) => {
    if (!rating) return 'N/A';
    return `${rating.toFixed(1)}/10`;
  };

  return (
    <>
      <ModalOverlay onClick={onClose}>
        <ModalContent onClick={(e) => e.stopPropagation()}>
          <CloseButton onClick={onClose}>×</CloseButton>
          
          <MovieHeader 
            style={{
              backgroundImage: movieDetails.backdrop_path 
                ? `url(${APIService.getImageUrl(movieDetails.backdrop_path)})`
                : 'linear-gradient(45deg, #111, #333)'
            }}
          >
            <HeaderOverlay>
              <MovieTitle>
                {movieDetails.title || movieDetails.name || movieDetails.original_name}
              </MovieTitle>
            </HeaderOverlay>
          </MovieHeader>
          
          <MovieInfo>
            <MovieOverview>
              {movieDetails.overview || 'No description available.'}
            </MovieOverview>
            
            <div style={{ marginBottom: '25px' }}>
              <PlayButton onClick={() => setShowPlayer(true)}>
                ▶ Play
              </PlayButton>
              <AddToListButton>
                + My List
              </AddToListButton>
            </div>
            
            <MovieDetailsGrid>
              <DetailItem>
                <DetailLabel>Release Date</DetailLabel>
                <DetailValue>{formatDate(movieDetails.release_date || movieDetails.first_air_date)}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Runtime</DetailLabel>
                <DetailValue>{formatRuntime(movieDetails.runtime)}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Rating</DetailLabel>
                <DetailValue>{formatRating(movieDetails.vote_average)}</DetailValue>
              </DetailItem>
              <DetailItem>
                <DetailLabel>Popularity</DetailLabel>
                <DetailValue>{Math.round(movieDetails.popularity || 0)}</DetailValue>
              </DetailItem>
            </MovieDetailsGrid>
          </MovieInfo>
        </ModalContent>
      </ModalOverlay>
      
      {showPlayer && (
        <VideoPlayer 
          movie={movieDetails} 
          onClose={() => setShowPlayer(false)} 
        />
      )}
    </>
  );
};

export default MovieDetails;