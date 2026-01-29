import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss']
})
export class HomePage {

  cards = [
    {
      img: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
      title: 'ChatGPT',
      text: 'Modelo de lenguaje de OpenAI que ayuda a conversar, aprender y resolver problemas.',
      link: 'manual chat gpt.html',
      button: 'Manual ChatGPT'
    },
    {
      img: 'https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/gemini-color.png',
      title: 'Gemini',
      text: 'IA de Google enfocada en razonamiento avanzado y análisis multimodal.',
      link: 'manual gemini.html',
      button: 'Manual Gemini'
    },
    {
      img: 'https://cdn-icons-png.flaticon.com/512/4712/4712109.png',
      title: 'Uso correcto',
      text: 'La IA debe usarse como apoyo para aprender, no para copiar.'
    },
    {
      img: 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png',
      title: 'Vida cotidiana',
      text: 'Ayuda a organizar tareas, resolver dudas y planificar actividades.'
    },
    {
      img: 'https://cdn-icons-png.flaticon.com/512/3135/3135755.png',
      title: 'Estudios',
      text: 'Explica temas, apoya tareas y facilita el aprendizaje personalizado.'
    },
    {
      img: 'https://cdn-icons-png.flaticon.com/512/1995/1995574.png',
      title: 'Trabajo',
      text: 'Automatiza procesos y mejora la productividad laboral.'
    },
    {
      img: 'https://cdn-icons-png.flaticon.com/512/4712/4712139.png',
      title: 'Futuro',
      text: 'Transformará la educación, la medicina y la sociedad.'
    },
    {
      img: 'https://png.pngtree.com/png-vector/20230814/ourmid/pngtree-sticker-with-an-image-of-a-boy-thinking-with-a-cloud-vector-png-image_6892727.png',
      video: 'https://www.youtube.com/embed/LWvHKOIg8ak'
    }
  ];

}
