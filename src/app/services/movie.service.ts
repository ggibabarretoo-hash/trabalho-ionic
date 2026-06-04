import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  posterUrl: string;
  vote_average: number;
  release_date: string;
  overview: string;
  genres?: Genre[];
  genre_names?: string[];
  backdrop_path?: string;
  backdropUrl?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private baseUrl = 'https://api.themoviedb.org/3';
  private imageBaseUrl = 'https://image.tmdb.org/t/p/w500';
  private backdropBaseUrl = 'https://image.tmdb.org/t/p/w1280';

  // Fallback Mock Movies Database
  private mockMovies: Movie[] = [
    {
      id: 278,
      title: 'Um Sonho de Liberdade',
      poster_path: '/lyQRSr6k6n226H2jQLzsj78kr05.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/lyQRSr6k6n226H2jQLzsj78kr05.jpg',
      vote_average: 8.7,
      release_date: '1994-09-23',
      overview: 'Dois homens presos desenvolvem uma forte amizade ao longo de muitos anos, encontrando consolo e eventual redenção através de atos de decência comum.',
      genre_names: ['Drama', 'Crime'],
      genres: [{ id: 18, name: 'Drama' }, { id: 80, name: 'Crime' }]
    },
    {
      id: 238,
      title: 'O Poderoso Chefão',
      poster_path: '/3bhkrj6PjOqZE5B4gB3y6Alrh4c.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/3bhkrj6PjOqZE5B4gB3y6Alrh4c.jpg',
      vote_average: 8.7,
      release_date: '1972-03-14',
      overview: 'Don Vito Corleone, o chefe de uma família mafiosa de Nova York, tenta proteger seu império e sua família enquanto seu filho mais novo, Michael, relutantemente entra no mundo do crime.',
      genre_names: ['Drama', 'Crime'],
      genres: [{ id: 18, name: 'Drama' }, { id: 80, name: 'Crime' }]
    },
    {
      id: 155,
      title: 'Batman: O Cavaleiro das Trevas',
      poster_path: '/qJ2tWw7561yicIv2Lz7s1m49EBW.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tWw7561yicIv2Lz7s1m49EBW.jpg',
      vote_average: 8.5,
      release_date: '2008-07-16',
      overview: 'Com a ajuda do tenente Jim Gordon e do promotor público Harvey Dent, Batman decide destruir o crime organizado em Gotham. Mas a tríade é ameaçada por uma mente criminosa conhecida como Coringa.',
      genre_names: ['Drama', 'Ação', 'Crime'],
      genres: [{ id: 18, name: 'Drama' }, { id: 28, name: 'Ação' }, { id: 80, name: 'Crime' }]
    },
    {
      id: 680,
      title: 'Pulp Fiction: Tempo de Violência',
      poster_path: '/d5i251kzoJzgj4goV00QQI5z5jF.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/d5i251kzoJzgj4goV00QQI5z5jF.jpg',
      vote_average: 8.5,
      release_date: '1994-09-10',
      overview: 'As vidas de dois assassinos da máfia, um boxeador, a esposa de um gângster e um casal de assaltantes se entrelaçam em quatro histórias de violência e redenção.',
      genre_names: ['Thriller', 'Crime'],
      genres: [{ id: 53, name: 'Thriller' }, { id: 80, name: 'Crime' }]
    },
    {
      id: 157336,
      title: 'Interestelar',
      poster_path: '/gEU2QniE6E7vXIjbgmJ6axeh8j5.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E7vXIjbgmJ6axeh8j5.jpg',
      vote_average: 8.4,
      release_date: '2014-11-05',
      overview: 'Um grupo de exploradores viaja através de um buraco de minhoca no espaço, na tentativa de garantir a sobrevivência da humanidade.',
      genre_names: ['Ficção Científica', 'Drama', 'Aventura'],
      genres: [{ id: 878, name: 'Ficção Científica' }, { id: 18, name: 'Drama' }, { id: 12, name: 'Aventura' }]
    },
    {
      id: 27205,
      title: 'A Origem',
      poster_path: '/ljsQgJ24m29OlhZ0wERz7vADa4W.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/ljsQgJ24m29OlhZ0wERz7vADa4W.jpg',
      vote_average: 8.3,
      release_date: '2010-07-15',
      overview: 'Um ladrão que rouba segredos corporativos por meio do uso da tecnologia de compartilhamento de sonhos tem a chance de limpar seu histórico de crimes se conseguir plantar uma ideia na mente de um herdeiro.',
      genre_names: ['Ação', 'Ficção Científica', 'Aventura'],
      genres: [{ id: 28, name: 'Ação' }, { id: 878, name: 'Ficção Científica' }, { id: 12, name: 'Aventura' }]
    },
    {
      id: 550,
      title: 'Clube da Luta',
      poster_path: '/bptqV8w5NS67aa6pui4oVz47662.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/bptqV8w5NS67aa6pui4oVz47662.jpg',
      vote_average: 8.4,
      release_date: '1999-10-15',
      overview: 'Um homem deprimido que sofre de insônia conhece um estranho vendedor de sabão chamado Tyler Durden e logo se encontra morando em uma casa suja depois que seu apartamento perfeito é destruído. A dupla cria um clube com regras rígidas onde homens lutam.',
      genre_names: ['Drama', 'Thriller'],
      genres: [{ id: 18, name: 'Drama' }, { id: 53, name: 'Thriller' }]
    },
    {
      id: 693134,
      title: 'Duna: Parte 2',
      poster_path: '/czembWC00LCE5rjC6nPghmU7zIF.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/czembWC00LCE5rjC6nPghmU7zIF.jpg',
      vote_average: 8.2,
      release_date: '2024-02-27',
      overview: 'Paul Atreides se une a Chani e aos Fremen enquanto busca vingança contra os conspiradores que destruíram sua família. Enfrentando uma escolha entre o amor de sua vida e o destino do universo, ele se esforça para evitar um futuro terrível.',
      genre_names: ['Ficção Científica', 'Aventura'],
      genres: [{ id: 878, name: 'Ficção Científica' }, { id: 12, name: 'Aventura' }]
    },
    {
      id: 872585,
      title: 'Oppenheimer',
      poster_path: '/8Gxv2Z7mJqDslGW5wZBFnZhi2qg.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv2Z7mJqDslGW5wZBFnZhi2qg.jpg',
      vote_average: 8.1,
      release_date: '2023-07-19',
      overview: 'A história do físico americano J. Robert Oppenheimer e seu papel no desenvolvimento da bomba atômica durante a Segunda Guerra Mundial.',
      genre_names: ['Drama', 'História', 'Biografia'],
      genres: [{ id: 18, name: 'Drama' }, { id: 36, name: 'História' }]
    },
    {
      id: 634649,
      title: 'Homem-Aranha: Sem Volta Para Casa',
      poster_path: '/f4QrZg8t2c056GD7aZp6m6ju2m4.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/f4QrZg8t2c056GD7aZp6m6ju2m4.jpg',
      vote_average: 8.0,
      release_date: '2021-12-15',
      overview: 'Peter Parker tem a sua identidade secreta revelada e pede ajuda ao Doutor Estranho. Quando um feitiço dá errado, vilões de outros mundos começam a aparecer, forçando Peter a descobrir o que realmente significa ser o Homem-Aranha.',
      genre_names: ['Ação', 'Aventura', 'Ficção Científica'],
      genres: [{ id: 28, name: 'Ação' }, { id: 12, name: 'Aventura' }, { id: 878, name: 'Ficção Científica' }]
    },
    {
      id: 603,
      title: 'Matrix',
      poster_path: '/lh0a7tGEil3oRP79NW427tTE7bx.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/lh0a7tGEil3oRP79NW427tTE7bx.jpg',
      vote_average: 8.2,
      release_date: '1999-03-30',
      overview: 'Um jovem programador de computador é atraído para uma conspiração cibernética e descobre que a realidade em que vivemos é uma simulação criada por inteligências artificiais para controlar os humanos.',
      genre_names: ['Ficção Científica', 'Ação'],
      genres: [{ id: 878, name: 'Ficção Científica' }, { id: 28, name: 'Ação' }]
    },
    {
      id: 496243,
      title: 'Parasita',
      poster_path: '/7cCl413pB58wWpXF7c4p5zU8wV.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/7cCl413pB58wWpXF7c4p5zU8wV.jpg',
      vote_average: 8.5,
      release_date: '2019-05-30',
      overview: 'Toda a família de Ki-taek está desempregada, vivendo num porão sujo e apertado. Uma obra do acaso faz com que o filho adolescente comece a dar aulas de inglês à filha de uma família rica. Membros da família, um a um, vão se infiltrando na casa.',
      genre_names: ['Drama', 'Thriller', 'Comédia'],
      genres: [{ id: 18, name: 'Drama' }, { id: 53, name: 'Thriller' }, { id: 35, name: 'Comédia' }]
    },
    {
      id: 13,
      title: 'Forrest Gump: O Contador de Histórias',
      poster_path: '/arw2vcIEbyMrH06m2232Q0aeUXi.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/arw2vcIEbyMrH06m2232Q0aeUXi.jpg',
      vote_average: 8.5,
      release_date: '1994-06-23',
      overview: 'Quarenta anos da história recente dos Estados Unidos, vistos pelos olhos de Forrest Gump, um rapaz com QI abaixo da média, mas que participa de eventos históricos cruciais e vive um grande amor.',
      genre_names: ['Drama', 'Romance', 'Comédia'],
      genres: [{ id: 18, name: 'Drama' }, { id: 10749, name: 'Romance' }, { id: 35, name: 'Comédia' }]
    },
    {
      id: 122,
      title: 'O Senhor dos Anéis: O Retorno do Rei',
      poster_path: '/aKuEwP525s0Zp0yA20hC7n113wL.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/aKuEwP525s0Zp0yA20hC7n113wL.jpg',
      vote_average: 8.6,
      release_date: '2003-12-01',
      overview: 'O confronto final entre as forças do bem e do mal pelo controle da Terra Média. Frodo e Sam aproximam-se da Montanha da Perdição para destruir o Um Anel.',
      genre_names: ['Fantasia', 'Aventura', 'Ação'],
      genres: [{ id: 14, name: 'Fantasia' }, { id: 12, name: 'Aventura' }, { id: 28, name: 'Ação' }]
    },
    {
      id: 502356,
      title: 'Super Mario Bros. O Filme',
      poster_path: '/v0wR5u1sMewvVn2u83QJc7Q5k6j.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/v0wR5u1sMewvVn2u83QJc7Q5k6j.jpg',
      vote_average: 7.7,
      release_date: '2023-04-05',
      overview: 'Os encanadores do Brooklyn, Mario e Luigi, são transportados por um cano misterioso para o Reino dos Cogumelos, governado pela Princesa Peach, mas ameaçado pelo tirano Bowser.',
      genre_names: ['Animação', 'Aventura', 'Comédia', 'Família'],
      genres: [{ id: 16, name: 'Animação' }, { id: 12, name: 'Aventura' }, { id: 35, name: 'Comédia' }, { id: 10751, name: 'Família' }]
    },
    {
      id: 1022789,
      title: 'Divertida Mente 2',
      poster_path: '/vD5C227mJqDslGW5wZBFnZhi2qg.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/vD5C227mJqDslGW5wZBFnZhi2qg.jpg',
      vote_average: 7.6,
      release_date: '2024-06-12',
      overview: 'O quartel-general das emoções de Riley está passando por uma demolição repentina para dar espaço a algo totalmente inesperado: novas emoções! Alegria, Tristeza, Raiva, Medo e Nojinho não sabem como reagir com a chegada da Ansiedade.',
      genre_names: ['Animação', 'Família', 'Drama', 'Comédia'],
      genres: [{ id: 16, name: 'Animação' }, { id: 10751, name: 'Família' }, { id: 18, name: 'Drama' }, { id: 35, name: 'Comédia' }]
    },
    {
      id: 519182,
      title: 'Meu Malvado Favorito 4',
      poster_path: '/w9xGv2Z7mJqDslGW5wZBFnZhi2qg.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/w9xGv2Z7mJqDslGW5wZBFnZhi2qg.jpg',
      vote_average: 7.2,
      release_date: '2024-07-03',
      overview: 'Gru, Lucy, Margo, Edith e Agnes dão as boas-vindas a um novo membro da família, Gru Jr., que pretende atormentar seu pai. Enquanto isso, Gru enfrenta um novo vilão, Maxime Le Mal, e sua namorada Valentina.',
      genre_names: ['Animação', 'Família', 'Comédia', 'Ação'],
      genres: [{ id: 16, name: 'Animação' }, { id: 10751, name: 'Família' }, { id: 35, name: 'Comédia' }, { id: 28, name: 'Ação' }]
    },
    {
      id: 70160,
      title: 'O Hobbit: Uma Jornada Inesperada',
      poster_path: '/gEU2QniE6E7vXIjbgmJ6axeh8j5.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/uF4567MewvVn2u83QJc7Q5k6j.jpg',
      vote_average: 7.3,
      release_date: '2012-11-26',
      overview: 'Bilbo Bolseiro é levado a uma aventura épica para recuperar o Reino de Erebor, a terra dos Anões, que foi conquistada pelo terrível dragão Smaug.',
      genre_names: ['Aventura', 'Fantasia', 'Ação'],
      genres: [{ id: 12, name: 'Aventura' }, { id: 14, name: 'Fantasia' }, { id: 28, name: 'Ação' }]
    },
    {
      id: 671,
      title: 'Harry Potter e a Pedra Filosofal',
      poster_path: '/gDU2QniE6E7vXIjbgmJ6axeh8j5.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/fbAcu0401829z5wWpX7c4p5zU8.jpg',
      vote_average: 7.9,
      release_date: '2001-11-16',
      overview: 'Harry Potter descobre no dia do seu aniversário de 11 anos que é um bruxo e foi convidado para ingressar em Hogwarts, a escola de magia. Lá ele faz grandes amigos e enfrenta terríveis perigos.',
      genre_names: ['Aventura', 'Fantasia', 'Família'],
      genres: [{ id: 12, name: 'Aventura' }, { id: 14, name: 'Fantasia' }, { id: 10751, name: 'Família' }]
    },
    {
      id: 929590,
      title: 'Guerra Civil',
      poster_path: '/zDu1T2z5F6U8.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/zDu1T2z5F6U8.jpg',
      vote_average: 7.0,
      release_date: '2024-04-10',
      overview: 'Em um futuro distópico, uma equipe de jornalistas viaja pelos Estados Unidos durante uma guerra civil que se intensifica rapidamente, lutando para sobreviver e reportar a verdade.',
      genre_names: ['Ação', 'Drama', 'Guerra'],
      genres: [{ id: 28, name: 'Ação' }, { id: 18, name: 'Drama' }, { id: 10752, name: 'Guerra' }]
    }
  ];

  constructor(private http: HttpClient) {}

  private getActiveApiKey(): string | null {
    return localStorage.getItem('tmdb_api_key');
  }

  // Detect if the stored credential is a v4 Bearer JWT or a v3 API key.
  // JWT tokens begin with 'eyJ' (Base64-encoded `{`).
  private isBearerToken(key: string): boolean {
    return key.startsWith('eyJ');
  }

  // Build request options: v4 uses Authorization header, v3 uses query params.
  private buildAuthParams(key: string): { headers?: HttpHeaders; params?: { [k: string]: string } } {
    if (this.isBearerToken(key)) {
      return {
        headers: new HttpHeaders({ Authorization: `Bearer ${key}` })
      };
    }
    return {}; // v3 key is appended inline as ?api_key=...
  }

  // Build the URL — for v4 tokens the api_key param is NOT used.
  private buildUrl(endpoint: string, key: string, extraParams: string = ''): string {
    if (this.isBearerToken(key)) {
      return `${this.baseUrl}${endpoint}?language=pt-BR${extraParams ? '&' + extraParams : ''}`;
    }
    return `${this.baseUrl}${endpoint}?api_key=${key}&language=pt-BR${extraParams ? '&' + extraParams : ''}`;
  }

  // Helper to format movies from TMDB API format
  private formatMovie(item: any): Movie {
    return {
      id: item.id,
      title: item.title,
      poster_path: item.poster_path,
      posterUrl: item.poster_path 
        ? `${this.imageBaseUrl}${item.poster_path}` 
        : 'assets/images/no-poster.png',
      vote_average: parseFloat(item.vote_average?.toFixed(1) || '0.0'),
      release_date: item.release_date || '',
      overview: item.overview || 'Sem sinopse disponível.',
      genre_names: item.genre_ids ? this.mapGenreIds(item.genre_ids) : [],
      genres: item.genres || [],
      backdrop_path: item.backdrop_path,
      backdropUrl: item.backdrop_path ? `${this.backdropBaseUrl}${item.backdrop_path}` : undefined
    };
  }

  // Get Top Rated movies (Top 50)
  getTopRated(): Observable<Movie[]> {
    const key = this.getActiveApiKey();
    if (!key) {
      return of(this.getMockTop50());
    }

    const url = this.buildUrl('/movie/top_rated', key, 'page=1');
    const opts = this.buildAuthParams(key);
    return this.http.get<any>(url, opts).pipe(
      map(response => {
        const movies = (response.results || []).map((item: any) => this.formatMovie(item));
        return movies;
      }),
      catchError(() => of(this.getMockTop50()))
    );
  }

  // Get Recent movies
  getRecentMovies(): Observable<Movie[]> {
    const key = this.getActiveApiKey();
    if (!key) {
      return of(this.getMockRecent());
    }

    const url = this.buildUrl('/movie/now_playing', key, 'page=1');
    const opts = this.buildAuthParams(key);
    return this.http.get<any>(url, opts).pipe(
      map(response => {
        return (response.results || []).map((item: any) => this.formatMovie(item));
      }),
      catchError(() => of(this.getMockRecent()))
    );
  }

  // Search movies by query
  searchMovies(query: string): Observable<Movie[]> {
    if (!query || query.trim() === '') {
      return of([]);
    }

    const key = this.getActiveApiKey();
    if (!key) {
      const filtered = this.mockMovies.filter(m =>
        m.title.toLowerCase().includes(query.toLowerCase()) ||
        m.overview.toLowerCase().includes(query.toLowerCase())
      );
      return of(filtered);
    }

    const url = this.buildUrl('/search/movie', key, `query=${encodeURIComponent(query)}`);
    const opts = this.buildAuthParams(key);
    return this.http.get<any>(url, opts).pipe(
      map(response => {
        return (response.results || []).map((item: any) => this.formatMovie(item));
      }),
      catchError(() => {
        const filtered = this.mockMovies.filter(m =>
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          m.overview.toLowerCase().includes(query.toLowerCase())
        );
        return of(filtered);
      })
    );
  }

  // Get details of a single movie by ID
  getMovieDetails(id: number | string): Observable<Movie> {
    const key = this.getActiveApiKey();
    const movieId = Number(id);

    if (!key) {
      const found = this.mockMovies.find(m => m.id === movieId);
      return of(found || this.mockMovies[0]);
    }

    const url = this.buildUrl(`/movie/${movieId}`, key);
    const opts = this.buildAuthParams(key);
    return this.http.get<any>(url, opts).pipe(
      map(item => {
        const formatted = this.formatMovie(item);
        formatted.genres = item.genres || [];
        formatted.genre_names = (item.genres || []).map((g: any) => g.name);
        return formatted;
      }),
      catchError(() => {
        const found = this.mockMovies.find(m => m.id === movieId);
        return of(found || this.mockMovies[0]);
      })
    );
  }

  // Helpers for Mock Sorting
  private getMockTop50(): Movie[] {
    const sorted = [...this.mockMovies].sort((a, b) => b.vote_average - a.vote_average);
    // Duplicate mock items to create a longer list of up to 50 items if requested, so it looks full
    let list = [...sorted];
    while (list.length < 50) {
      list = [...list, ...sorted.map(m => ({ ...m, id: m.id + 10000 + list.length }))];
    }
    return list.slice(0, 50);
  }

  private getMockRecent(): Movie[] {
    return [...this.mockMovies].sort((a, b) => {
      return new Date(b.release_date).getTime() - new Date(a.release_date).getTime();
    });
  }

  // Helper to map TMDB genre IDs to names (simplified)
  private mapGenreIds(ids: number[]): string[] {
    const genresMap: { [key: number]: string } = {
      28: 'Ação', 12: 'Aventura', 16: 'Animação', 35: 'Comédia', 80: 'Crime',
      99: 'Documentário', 18: 'Drama', 10751: 'Família', 14: 'Fantasia',
      36: 'História', 27: 'Terror', 10402: 'Música', 9648: 'Mistério',
      10749: 'Romance', 878: 'Ficção Científica', 10770: 'Cinema TV',
      53: 'Thriller', 10752: 'Guerra', 37: 'Faroeste'
    };
    return ids.map(id => genresMap[id] || 'Filme').filter((v, i, a) => a.indexOf(v) === i);
  }
}
