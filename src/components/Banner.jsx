import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { APIService } from '../services/APIService';
import VideoPlayer from './VideoPlayer/VideoPlayer';

const BannerContainer = styled.header`
  color: white;
  object-fit: contain;
  height: 448px;
`;

const BannerContent = styled.div`
  margin-left: 30px;
  padding-top: 140px;
  height: 190px;
`;

const BannerTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  padding-bottom: 0.3rem;
`;

const BannerDescription = styled.h2`
  width: 45rem;
  line-height: 1.3;
  padding-top: 1rem;
  font-size: 0.9rem;
  max-width: 360px;
  height: 80px;
`;

const BannerButtons = styled.div`
  margin-top: 20px;
  
  button {
    cursor: pointer;
    color: #fff;
    outline: none;
    border: none;
    font-weight: 700;
    border-radius: 0.2vw;
    padding-left: 2rem;
    padding-right: 2rem;
    margin-right: 1rem;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    background-color: rgba(51, 51, 51, 0.5);
    
    &:hover {
      opacity: 0.8;
      transform: scale(1.08);
    }
  }
`;

const BannerFadeBottom = styled.div`
  height: 7.4rem;
  background-image: linear-gradient(
    180deg,
    transparent,
    rgba(37, 37, 37, 0.61),
    #111
  );
`;

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      try {
        // Get a random trending movie for the banner
        const trendingMovies = await APIService.fetchTrending();
        if (trendingMovies && trendingMovies.length > 0) {
          // Filter out movies without backdrop_path to ensure we have a valid image
          const validMovies = trendingMovies.filter(movie => movie.backdrop_path);
          if (validMovies.length > 0) {
            // Pick a random movie from the valid ones
            const randomIndex = Math.floor(Math.random() * Math.min(validMovies.length, 10)); // Limit to first 10 to get more popular ones
            setMovie(validMovies[randomIndex]);
          }
        }
      } catch (error) {
        console.error('Error fetching banner movie:', error);
      }
    };

    fetchBannerMovie();
  }, []);

  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  };

  return (
    <>
      <BannerContainer 
      style={{
        backgroundImage: movie ? `url(${APIService.getImageUrl(movie.backdrop_path)})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center center'
      }}
    >
      <BannerContent>
        <BannerTitle>
          {movie?.title || movie?.name || movie?.original_name}
        </BannerTitle>
        <BannerButtons>
          <button onClick={() => setShowPlayer(true)}>Play</button>
          <button>My List</button>
        </BannerButtons>
        <BannerDescription>
          {truncate(movie?.overview, 150)}
        </BannerDescription>
      </BannerContent>
      <BannerFadeBottom />
    </BannerContainer>
      {showPlayer && (
        <VideoPlayer 
          movie={movie} 
          onClose={() => setShowPlayer(false)} 
        />
      )}
    </>
  );
};

export default Banner;