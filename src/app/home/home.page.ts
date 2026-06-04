import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardTitle, 
  IonBadge, IonButton, IonSearchbar, IonSkeletonText, IonIcon, IonModal,
  IonInput, IonItem, IonLabel, IonNote, IonButtons
} from '@ionic/angular/standalone';
import { MovieService, Movie } from '../services/movie.service';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { CardHoverDirective } from '../directives/card-hover.directive';
import { addIcons } from 'ionicons';
import { settingsOutline, keyOutline, closeOutline, star, searchOutline, filmOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
    IonCard, IonCardHeader, IonCardTitle, 
    IonBadge, IonButton, IonSearchbar, IonSkeletonText, IonIcon, IonModal,
    IonInput, IonItem, IonLabel, IonNote, IonButtons,
    TruncatePipe,
    CardHoverDirective
  ]
})
export class HomePage implements OnInit {
  topMovies: Movie[] = [];
  recentMovies: Movie[] = [];
  searchResults: Movie[] = [];
  
  searchQuery: string = '';
  isLoading: boolean = true;
  hasError: boolean = false;
  isSearchMode: boolean = false;
  
  // API Key modal controls
  isSettingsOpen: boolean = false;
  apiKeyInput: string = '';
  isUsingMock: boolean = true;

  skeletons = Array(8).fill(0);

  constructor(private movieService: MovieService, private router: Router) {
    addIcons({ settingsOutline, keyOutline, closeOutline, star, searchOutline, filmOutline });

    // Pre-seed the TMDb v4 Bearer token if no key has been configured yet
    const DEFAULT_TMDB_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNGM3ZDM3MzVjMjliY2YyOWFhMzJiZDFjNzNhMjc1MiIsIm5iZiI6MTc4MDU5NTk0MC42ODk5OTk4LCJzdWIiOiI2YTIxYmNlNGM0NTQ3NzZjZGIzOTJlNjkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.9NrE59pWvQr2QtQ2SNfKUTLGj6WDDmI3iIjhy9Nbkkw';
    if (!localStorage.getItem('tmdb_api_key')) {
      localStorage.setItem('tmdb_api_key', DEFAULT_TMDB_TOKEN);
    }
  }

  ngOnInit() {
    this.checkApiKeyStatus();
    this.loadAllData();
  }

  checkApiKeyStatus() {
    const key = localStorage.getItem('tmdb_api_key');
    this.apiKeyInput = key || '';
    this.isUsingMock = !key;
  }

  loadAllData() {
    this.isLoading = true;
    this.hasError = false;
    
    if (this.isSearchMode && this.searchQuery.trim() !== '') {
      this.searchMovies();
    } else {
      this.loadDashboardData();
    }
  }

  loadDashboardData() {
    this.isLoading = true;
    this.movieService.getTopRated().subscribe({
      next: (topData) => {
        this.topMovies = topData;
        
        this.movieService.getRecentMovies().subscribe({
          next: (recentData) => {
            this.recentMovies = recentData;
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Erro ao carregar recentes', err);
            this.isLoading = false;
            this.hasError = true;
          }
        });
      },
      error: (err) => {
        console.error('Erro ao carregar top filmes', err);
        this.isLoading = false;
        this.hasError = true;
      }
    });
  }

  onSearch(event: any) {
    const value = event.target?.value || '';
    this.searchQuery = value;
    
    if (this.searchQuery.trim() === '') {
      this.isSearchMode = false;
      this.searchResults = [];
      this.loadDashboardData();
    } else {
      this.isSearchMode = true;
      this.searchMovies();
    }
  }

  searchMovies() {
    this.isLoading = true;
    this.movieService.searchMovies(this.searchQuery).subscribe({
      next: (data) => {
        this.searchResults = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro na busca', err);
        this.isLoading = false;
        this.hasError = true;
      }
    });
  }

  openSettings() {
    this.isSettingsOpen = true;
  }

  closeSettings() {
    this.isSettingsOpen = false;
  }

  saveApiKey() {
    if (this.apiKeyInput.trim() === '') {
      localStorage.removeItem('tmdb_api_key');
    } else {
      localStorage.setItem('tmdb_api_key', this.apiKeyInput.trim());
    }
    this.checkApiKeyStatus();
    this.isSettingsOpen = false;
    this.loadAllData();
  }

  viewDetails(movieId: number) {
    this.router.navigate(['/movie', movieId]);
  }

  getYear(dateStr: string): string {
    if (!dateStr) return 'N/A';
    return dateStr.split('-')[0];
  }
}
