import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card, Button } from 'react-bootstrap';

class App extends Component {
  // Initialisation de l'état (State)
  constructor(props) {
    super(props);
    this.state = {
      personne: {
        fullName: "Jean Dupont",
        bio: "Développeur full-stack passionné par React et l'architecture logicielle.",
        imgSrc: "https://unsplash.com",
        profession: "Ingénieur Logiciel"
      },
      montre: false,
      tempsEcoule: 0
    };
    // Référence pour stocker l'identifiant du setInterval
    this.timer = null;
  }

  // Cycle de vie : exécuté juste après le montage du composant
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState(prevState => ({
        tempsEcoule: prevState.tempsEcoule + 1
      }));
    }, 1000);
  }

  // Cycle de vie : exécuté juste avant la destruction du composant (évite les fuites de mémoire)
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // Fonction pour basculer la visibilité du profil
  basculerMontre = () => {
    this.setState(prevState => ({
      montre: !prevState.montre
    }));
  };

  render() {
    const { personne, montre, tempsEcoule } = this.state;

    return (
      <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light py-5">
        
        {/* Bouton de bascule de l'état "montre" */}
        <Button 
          variant={montre ? "danger" : "success"} 
          className="mb-4 px-4 py-2 rounded-pill shadow-sm"
          onClick={this.basculerMontre}
        >
          {montre ? "Masquer le profil" : "Afficher le profil"}
        </Button>

        {/* Affichage conditionnel du profil si montre est vrai */}
        {montre && (
          <Card style={{ width: '22rem', borderRadius: '15px' }} className="shadow-lg border-0 overflow-hidden mb-4 animate-fade-in">
            <Card.Img 
              variant="top" 
              src={personne.imgSrc} 
              style={{ height: '250px', objectFit: 'cover' }}
            />
            <Card.Body className="text-center">
              <Card.Title className="fw-bold fs-3 text-dark">{personne.fullName}</Card.Title>
              <Card.Subtitle className="text-muted mb-3 fw-bold">{personne.profession}</Card.Subtitle>
              <Card.Text className="text-secondary italic">
                "{personne.bio}"
              </Card.Text>
            </Card.Body>
          </Card>
        )}

        {/* Affichage du temps écoulé depuis le montage */}
        <div className="bg-white p-3 rounded-pill shadow-sm border text-muted px-4 font-monospace">
          Temps écoulé depuis le montage : <strong className="text-dark">{tempsEcoule}</strong> seconde{tempsEcoule > 1 ? 's' : ''}
        </div>

      </Container>
    );
  }
}

export default App;
