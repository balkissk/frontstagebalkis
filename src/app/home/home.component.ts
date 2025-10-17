import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  // 🌍 Liste des destinations (section "Top destinations en Tunisie")
  destinations = [
    {
      nom: 'Royal Tulip Taj Sultan',
      region: 'Hammamet',
      localisation: 'Hammamet - Tunisie',
      description: 'Détente en bord de mer // Bonne note // Confort optimal',
      imageUrl: 'assets/img/hotels/hotel1.jpg',
      prix: 196,
      promo: 15
    },
    {
      nom: 'Hôtel Amber El Fell',
      region: 'Hammamet',
      localisation: 'Hammamet - Tunisie',
      description: 'Séjour paisible // Service 24h/24 // Vue sur la mer',
      imageUrl: 'assets/img/hotels/hotel2.jpg',
      prix: 130,
      promo: 10
    },
    {
      nom: 'Yadis Hammamet',
      region: 'Sousse',
      localisation: 'Hammamet - Tunisie',
      description: 'Promotion 15% // Gratuité enfant <6 ans // Hôtel recommandé',
      imageUrl: 'assets/img/hotels/hotel3.jpg',
      prix: 102,
      promo: null
    },
    {
      nom: 'Mahdia Palace',
      region: 'Mahdia',
      localisation: 'Mahdia - Tunisie',
      description: 'Vue mer // Ambiance familiale // Très bien noté',
      imageUrl: 'assets/img/hotels/hotel4.jpg',
      prix: 150,
      promo: 20
    }
  ];


  // 🏷️ Liste des régions (onglets dynamiques)
  regions = [
    'Best off', 'Hammamet', 'Korba', 'Sousse', 'Monastir',

  ];
  selectedRegion = 'Best off';
  // 💡 Étapes dynamiques (section "Book your next trip")
  steps = [
    {
      image: 'assets/img/steps/istanbul.jpg',
      title: 'Istanbul',
      price: 1901
    },
    {
      image: 'assets/img/steps/bursa.jpg',
      title: 'Bursa',
      price: 3655
    },
    {
      image: 'assets/img/steps/dubai.jpg',
      title: 'Dubai',
      price: 4190
    }
  ];


  // ✈️ Offre mise en avant dans la carte de droite
  featuredTrip = {
    imageUrl: '/assets/img/steps/djerba.jpg',
    title: 'Séjour à Djerba',
    date: '14–20 Juin',
    info: 'Offre exclusive',
    people: '20 places restantes'
  };

  // 🔍 Bouton "Voir détails"
  voirDetails(dest?: any): void {
    if (dest) {
      alert(`🌴 Détails de ${dest.nom}\nDurée : ${dest.duree}\nPrix : ${dest.prix}\n\n${dest.description}`);
    } else {
      alert('✨ Détails du voyage : bientôt disponible !');
    }

  }
}
