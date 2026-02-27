import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { APIService } from '../services/APIService';
import MovieDetails from './MovieDetails';

const RowContainer = styled.div`
  margin-left: 20px;
  margin-bottom: 30px;

  > h2 {
    color: white;
    font-size: 20px;
    font-weight: bold;
    margin-left: 20px;
    margin-bottom: 10px;
  }

  .row_posters {
    display: flex;
    overflow-y: hidden;
    overflow-x: auto;
    padding: 20px;
    scrollbar-width: none; /* Firefox */
  }

  .row_posters::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  .row_poster {
    object-fit: contain;
    width: 200px;
    max-height: 200px;
    margin-right: 10px;
    transition: transform 450ms;
    border-radius: 5px;
    
    &:hover {
      transform: scale(1.08);
      opacity: 1;
      cursor: pointer;
    }
  }

  .row_posterLarge {
    max-height: 300px;
    width: 300px;

    &:hover {
      transform: scale(1.09);
    }
  }
`;

const Row = ({ title, fetchUrl, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchUrl();
        setMovies(data);
      } catch (error) {
        console.error('Error fetching data for row:', title, error);
      }
    };

    fetchData();
  }, [title, fetchUrl]);

  return (
    <>
      <RowContainer>
      <h2>{title}</h2>
      <div className="row_posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className={`row_poster ${isLargeRow && 'row_posterLarge'}`}
            src={APIService.getImageUrl(movie.poster_path)}
            alt={movie.name || movie.title}
            onClick={() => setSelectedMovie(movie)}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>
    </RowContainer>
      {selectedMovie && (
        <MovieDetails 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </>
  );
};

export default Row;