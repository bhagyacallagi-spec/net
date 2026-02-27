// Mock data for testing purposes
const mockData = {
  trending: [
    {
      id: 1,
      title: "Stranger Things",
      name: "Stranger Things",
      original_name: "Stranger Things",
      poster_path: "/4EYPN5mVIhKLfxGruy7Dy41dTVn.jpg",
      backdrop_path: "/bQBH9YxJ9xCdpkHXdvCfRrn5XE8.jpg",
      overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments."
    },
    {
      id: 2,
      title: "The Crown",
      name: "The Crown",
      original_name: "The Crown",
      poster_path: "/lzWhy5rkQ5TJJFiysfJ9JGBrltq.jpg",
      backdrop_path: "/mKKMSJTuTx8c8CtHsyX0Gb2Awj.jpg",
      overview: "The story of Queen Elizabeth II and the political rivalries and romance that shaped the latter half of the 20th century."
    },
    {
      id: 3,
      title: "Ozark",
      name: "Ozark",
      original_name: "Ozark",
      poster_path: "/uC6TTUhP84LBg9CLXIJCzc1s2pe.jpg",
      backdrop_path: "/6h8uY8TOOpJ1zJFHVpqC5oWcNhv.jpg",
      overview: "A financial adviser drags his family from Chicago to the Missouri Ozarks."
    },
    {
      id: 4,
      title: "The Witcher",
      name: "The Witcher",
      original_name: "The Witcher",
      poster_path: "/zrPpUlehQaBf8YX2NrVrKK8IEpf.jpg",
      backdrop_path: "/fm6KqXpk3M2PV19tpi9y2oV74p.jpg",
      overview: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world."
    },
    {
      id: 5,
      title: "Money Heist",
      name: "Money Heist",
      original_name: "La Casa de Papel",
      poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
      backdrop_path: "/h4M8os1sbLvMzEep3XEGVwqFMtL.jpg",
      overview: "An unusual group of robbers attempt to carry out the most perfect robbery."
    },
    {
      id: 6,
      title: "Breaking Bad",
      name: "Breaking Bad",
      original_name: "Breaking Bad",
      poster_path: "/ggFHVNu6YYIr2pN7m8MlYWYxePP.jpg",
      backdrop_path: "/6MbAf4VHQcpZUc6c0hV4ozfq8du.jpg",
      overview: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine."
    },
    {
      id: 7,
      title: "Black Mirror",
      name: "Black Mirror",
      original_name: "Black Mirror",
      poster_path: "/dzHmcFWvAfrzPIe1H4TpQcQwP7q.jpg",
      backdrop_path: "/6vBsjNUnEmCFXLq4H1qsfEHRHGD.jpg",
      overview: "An anthology series exploring a twisted, high-tech multiverse."
    },
    {
      id: 8,
      title: "Narcos",
      name: "Narcos",
      original_name: "Narcos",
      poster_path: "/oAPmnCmS4sKtpt482YM8lamQSdf.jpg",
      backdrop_path: "/6vaJ7PG0lzM8YN0lI8Ym6fTE1AS.jpg",
      overview: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar."
    }
  ],
  netflixOriginals: [
    {
      id: 9,
      title: "House of Cards",
      name: "House of Cards",
      original_name: "House of Cards",
      poster_path: "/h6ZgnNCUizhtPHw7f6b9IY8w72r.jpg",
      backdrop_path: "/A6u4jnGWvygR8Z5HZDQO6qGXrJI.jpg",
      overview: "A ruthless politician will stop at nothing to conquer Washington D.C."
    },
    {
      id: 10,
      title: "Orange Is the New Black",
      name: "Orange Is the New Black",
      original_name: "Orange Is the New Black",
      poster_path: "/7MBX3aTd7J28pd6MFZKHeIv55ai.jpg",
      backdrop_path: "/sPqztJubJY9YCkMIw4QhJMi6Ge9.jpg",
      overview: "The story of Piper Chapman, a woman in her thirties who is sentenced to fifteen months."
    },
    {
      id: 11,
      title: "The Umbrella Academy",
      name: "The Umbrella Academy",
      original_name: "The Umbrella Academy",
      poster_path: "/scZlQQYnDVlnnf0AI52RGFj8k8W.jpg",
      backdrop_path: "/4WHJgE8blKN6fkNDFRC6CMFRcNV.jpg",
      overview: "A dysfunctional family of superheroes reunites."
    },
    {
      id: 12,
      title: "Dark",
      name: "Dark",
      original_name: "Dark",
      poster_path: "/eVuTvZTnlOAiUQLhMGbgchljFG0.jpg",
      backdrop_path: "/35TsAWgW5Yco14YwpW1U0mKyrHj.jpg",
      overview: "A missing child sets four families on a frantic hunt for answers."
    }
  ],
  topRated: [
    {
      id: 13,
      title: "The Shawshank Redemption",
      name: "The Shawshank Redemption",
      original_name: "The Shawshank Redemption",
      poster_path: "/q6y0Go1tsGEsmtFrydB019tDMdU.jpg",
      backdrop_path: "/pqoTALYVtWiLvtRx7XhiauYDw7Y.jpg",
      overview: "Two imprisoned men bond over a number of years."
    },
    {
      id: 14,
      title: "The Godfather",
      name: "The Godfather",
      original_name: "The Godfather",
      poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
      backdrop_path: "/loRmRzQXZeqG78TqZuyvSlEQfZb.jpg",
      overview: "The aging patriarch of an organized crime dynasty transfers control."
    },
    {
      id: 15,
      title: "Inception",
      name: "Inception",
      original_name: "Inception",
      poster_path: "/oYuLEt3zVCKq57quH8687QfPCxI.jpg",
      backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      overview: "A thief who steals corporate secrets enters the subconscious."
    },
    {
      id: 16,
      title: "Pulp Fiction",
      name: "Pulp Fiction",
      original_name: "Pulp Fiction",
      poster_path: "/fIE3lAGcZDV1G6XM5KMmuenbBHt.jpg",
      backdrop_path: "/kq4HF7WekAHjb6Ycjr1WyY8hCfE.jpg",
      overview: "The lives of two mob hitmen intertwine."
    }
  ],
  actionMovies: [
    {
      id: 17,
      title: "Mad Max: Fury Road",
      name: "Mad Max: Fury Road",
      original_name: "Mad Max: Fury Road",
      poster_path: "/khuOP10BRuJilewwBgGWkzNJfoK.jpg",
      backdrop_path: "/phszFd0XDtv21aVftZaf1uFU1Zm.jpg",
      overview: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler."
    },
    {
      id: 18,
      title: "John Wick",
      name: "John Wick",
      original_name: "John Wick",
      poster_path: "/fZPSd912bBMfGaFazVRBDXPVrUb.jpg",
      backdrop_path: "/oZrF5ytvcdfVGDiDSs40DBUiqQv.jpg",
      overview: "An ex-hit-man comes out of retirement to track down the gangsters."
    },
    {
      id: 19,
      title: "Mission: Impossible - Fallout",
      name: "Mission: Impossible - Fallout",
      original_name: "Mission: Impossible - Fallout",
      poster_path: "/AkJQpZstg5H7ZT06iVKSXgh4PbJ.jpg",
      backdrop_path: "/5qxeVmXf2nkaTBUlhuUVDkjNgX4.jpg",
      overview: "Ethan Hunt and his team race against time after a mission gone wrong."
    },
    {
      id: 20,
      title: "Avengers: Endgame",
      name: "Avengers: Endgame",
      original_name: "Avengers: Endgame",
      poster_path: "/or0E5flzl8jNUZAuTU6wmjqmjn6.jpg",
      backdrop_path: "/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
      overview: "After the devastating events of Infinity War, the Avengers assemble once more."
    }
  ],
  comedyMovies: [
    {
      id: 21,
      title: "Superbad",
      name: "Superbad",
      original_name: "Superbad",
      poster_path: "/7klqU4mlTKFQfQ6EpnET3U5mzec.jpg",
      backdrop_path: "/7yWseyVz9aSy8cauTABLy7xa4eu.jpg",
      overview: "Two co-dependent high school seniors are forced to deal with separation anxiety."
    },
    {
      id: 22,
      title: "The Grand Budapest Hotel",
      name: "The Grand Budapest Hotel",
      original_name: "The Grand Budapest Hotel",
      poster_path: "/eWdyYQrejauezLh4KHVhfLFfPqc.jpg",
      backdrop_path: "/gaalntkZZsMOhdeuP71AsOS1OHU.jpg",
      overview: "The adventures of Gustave H, a legendary concierge at a famous European hotel."
    },
    {
      id: 23,
      title: "Anchorman: The Legend of Ron Burgundy",
      name: "Anchorman: The Legend of Ron Burgundy",
      original_name: "Anchorman: The Legend of Ron Burgundy",
      poster_path: "/a6eAWN7J4AUAAfFIEdWNpG6mf9C.jpg",
      backdrop_path: "/4rqzPFYxXGTYdF488l6ACXQhG4.jpg",
      overview: "Ron Burgundy is San Diego's top-rated newsman."
    },
    {
      id: 24,
      title: "Game Night",
      name: "Game Night",
      original_name: "Game Night",
      poster_path: "/8v7i3Zb3lgES6PNjtwxhCBoufY.jpg",
      backdrop_path: "/teCy1egGQbPBMbkc0nCkb5LQV72.jpg",
      overview: "A group of friends who meet regularly for game nights find themselves"
    }
  ]
};

export const MockDataService = {
  fetchTrending: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockData.trending), 500);
    });
  },

  fetchNetflixOriginals: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockData.netflixOriginals), 500);
    });
  },

  fetchTopRated: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockData.topRated), 500);
    });
  },

  fetchActionMovies: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockData.actionMovies), 500);
    });
  },

  fetchComedyMovies: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(mockData.comedyMovies), 500);
    });
  },

  fetchHorrorMovies: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve([
        {
          id: 25,
          title: "Hereditary",
          name: "Hereditary",
          original_name: "Hereditary",
          poster_path: "/mzTOQXA6rbqZ1WKHqn1hKcixUX.jpg",
          backdrop_path: "/rvdaVvBbGPqyY50xUfFx7SIhG1w.jpg",
          overview: "A family deals with tragic loss, ultimately facing horrors."
        },
        {
          id: 26,
          title: "Get Out",
          name: "Get Out",
          original_name: "Get Out",
          poster_path: "/swSVbBa5Ax34uHH8pZrq0z2t3Q9.jpg",
          backdrop_path: "/nsjfcP36kqiHRAVu3VoLo5U3ZJk.jpg",
          overview: "A young African-American visits his white girlfriend's parents estate."
        }
      ]), 500);
    });
  },

  fetchRomanceMovies: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve([
        {
          id: 27,
          title: "The Notebook",
          name: "The Notebook",
          original_name: "The Notebook",
          poster_path: "/rAhruugTLXr13Wq2EKeHXNpR6db.jpg",
          backdrop_path: "/rwlVDUjDHwXFH8ku5pEIMhD2S0i.jpg",
          overview: "A poor yet passionate young man falls in love with a rich young woman."
        },
        {
          id: 28,
          title: "La La Land",
          name: "La La Land",
          original_name: "La La Land",
          poster_path: "/uDO8zWDhfWwoFdKS4fQc3oX00UA.jpg",
          backdrop_path: "/uAeQMAb6XCaYJ9axq7xFfZxo60H.jpg",
          overview: "While navigating their careers in Los Angeles, a pianist and an actress fall in love."
        }
      ]), 500);
    });
  },

  fetchDocumentaries: async () => {
    return new Promise(resolve => {
      setTimeout(() => resolve([
        {
          id: 29,
          title: "Won't You Be My Neighbor?",
          name: "Won't You Be My Neighbor?",
          original_name: "Won't You Be My Neighbor?",
          poster_path: "/5tVvUBJZJqoyCfVkx5h7g5XwZJZ.jpg",
          backdrop_path: "/6X2YHvjJVk1W2nd8veeH0hqFP5T.jpg",
          overview: "A portrait of children's television icon Fred Rogers."
        },
        {
          id: 30,
          title: "Free Solo",
          name: "Free Solo",
          original_name: "Free Solo",
          poster_path: "/wWrjcMdYg6mDbTP2mddi20yeP17.jpg",
          backdrop_path: "/4ze1HJ9UWrxs2ZX3e7LI2ELKb5t.jpg",
          overview: "Alex Honnold attempts to become the first person to ever free solo climb El Capitan."
        }
      ]), 500);
    });
  },

  fetchMovieDetails: async (movieId) => {
    return new Promise(resolve => {
      setTimeout(() => resolve({}), 500);
    });
  },

  getImageUrl: (path) => {
    return path ? `https://image.tmdb.org/t/p/w500${path}` : null;
  }
};