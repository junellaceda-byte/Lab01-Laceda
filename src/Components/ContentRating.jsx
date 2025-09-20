import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();

    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike: () => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
      },
      
      handleDislike: () => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      }
    };
  }
  render() {
    return (
     <>
     <div className='content-rating'>
      <h1>Demon Slayer: Kimetsu no Yaiba</h1>
      <p>
          Demon Slayer: Kimetsu no Yaiba (Japanese: 鬼滅の刃, Hepburn: Kimetsu no Yaiba; rgh. 'Blade of Demon Destruction'[4]) is a Japanese manga series written and illustrated by Koyoharu Gotouge. It was serialized in Shueisha's shōnen manga magazine Weekly Shōnen Jump from February 2016 to May 2020, with its chapters collected in 23 tankōbon volumes. It has been published in English by Viz Media and simultaneously on the Manga Plus platform by Shueisha. It follows teenage Tanjiro Kamado, who joins the Demon Slayer Corps after his family is slaughtered and the sole survivor, his younger sister Nezuko, is turned into a demon, in the hopes of turning her human again and defeating the demon king Muzan Kibutsuji.

An anime television series adaptation, produced by Ufotable, aired a 26-episode first season from April to September 2019, with a sequel film, Demon Slayer: Kimetsu no Yaiba – The Movie: Mugen Train, released in October 2020, which became the highest-grossing anime and Japanese film of all time. An 18-episode second season of the anime series aired from October 2021 to February 2022 while a feature-length compilation, Demon Slayer: Kimetsu no Yaiba – To the Swordsmith Village, was released in theaters on February 2023. An 11-episode third season aired from April to June 2023 while another compilation, Demon Slayer: Kimetsu no Yaiba – To the Hashira Training, was released in theaters on February 2024. An eight-episode fourth season aired from May to June 2024. A film trilogy sequel adapting the "Infinity Castle" story arc premiered in July 2025.

By July 2025, the manga had over 220 million copies in circulation, including digital versions, making it one of the best-selling manga series of all time; it was the best-selling manga of 2019 and 2020. It has received critical acclaim for its art, storyline, action scenes and characters. The Demon Slayer: Kimetsu no Yaiba franchise is one of the highest-grossing media franchises of all time.
      </p>
      <div className='rating-buttons'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
        </button>
        <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>
      </div>
     </div>
     </>
    );
  }
}

export default ContentRating;