178

Tue Oct 12 2021 11:27:45 GMT+0000 (temps universel coordonné)

 Pygame add soundtrack / music

import pygame file = 'some.mp3'
pygame.init() pygame.mixer.init() pygame.mixer.music.load(file) pygame.mixer.music.play(-1) # If the loops is - 1 then the music will repeat indefinitely.

