import './App.css';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';
import { APIService } from './services/APIService';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <Row 
        title="NETFLIX ORIGINALS" 
        fetchUrl={APIService.fetchNetflixOriginals}
        isLargeRow={true} 
      />
      <Row title="Trending Now" fetchUrl={APIService.fetchTrending} />
      <Row title="Top Rated" fetchUrl={APIService.fetchTopRated} />
      <Row title="Action Movies" fetchUrl={APIService.fetchActionMovies} />
      <Row title="Comedy Movies" fetchUrl={APIService.fetchComedyMovies} />
      <Row title="Horror Movies" fetchUrl={APIService.fetchHorrorMovies} />
      <Row title="Romance Movies" fetchUrl={APIService.fetchRomanceMovies} />
      <Row title="Documentaries" fetchUrl={APIService.fetchDocumentaries} />
    </div>
  );
}

export default App
