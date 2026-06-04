import { Component, OnInit, Input } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
  IonBadge, IonButton, IonSpinner, IonButtons, IonIcon
} from '@ionic/angular/standalone';
import { MovieService, Movie } from '../services/movie.service';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { addIcons } from 'ionicons';
import { arrowBackOutline, star, calendarOutline, videocamOutline, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-details',
  templateUrl: 'details.page.html',
  styleUrls: ['details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, 
    IonBadge, IonButton, IonSpinner, IonButtons, IonIcon,
    TruncatePipe,
    DatePipe,
    UpperCasePipe
  ]
})
export class DetailsPage implements OnInit {
  @Input() id!: string;

  movie: Movie | null = null;
  isLoading: boolean = true;
  hasError: boolean = false;

  constructor(private movieService: MovieService, private router: Router) {
    addIcons({ arrowBackOutline, star, calendarOutline, videocamOutline, timeOutline });
  }

  ngOnInit() {
    if (this.id) {
      this.loadMovieDetails();
    } else {
      this.hasError = true;
      this.isLoading = false;
    }
  }

  loadMovieDetails() {
    this.isLoading = true;
    this.hasError = false;
    this.movieService.getMovieDetails(this.id).subscribe({
      next: (data) => {
        this.movie = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar detalhes do filme', err);
        this.isLoading = false;
        this.hasError = true;
      }
    });
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
