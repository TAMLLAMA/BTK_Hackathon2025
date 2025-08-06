'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, FlipHorizontal } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import type { Flashcard } from '@/lib/types';
import { Button } from './ui/button';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
}

export function FlashcardsView({ flashcards }: FlashcardsViewProps) {
  const [flippedStates, setFlippedStates] = useState<boolean[]>(Array(flashcards.length).fill(false));

  const handleFlip = (index: number) => {
    const newFlippedStates = [...flippedStates];
    newFlippedStates[index] = !newFlippedStates[index];
    setFlippedStates(newFlippedStates);
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <Carousel className="w-full max-w-xl mx-auto">
          <CarouselContent>
            {flashcards.map((flashcard, index) => (
              <CarouselItem key={index}>
                <div className="p-1 perspective">
                  <div
                    className={`card-flipper w-full h-80 relative ${flippedStates[index] ? 'is-flipped' : ''}`}
                    onClick={() => handleFlip(index)}
                  >
                    {/* Front of the card */}
                    <div className="card-front absolute w-full h-full">
                      <div className="flex flex-col items-center justify-center p-6 text-center bg-card border rounded-lg shadow-md h-full cursor-pointer">
                        <p className="text-muted-foreground text-sm mb-4">Term</p>
                        <h3 className="text-2xl font-semibold">{flashcard.term}</h3>
                      </div>
                    </div>
                    {/* Back of the card */}
                    <div className="card-back absolute w-full h-full">
                      <div className="flex flex-col items-center justify-center p-6 text-center bg-card border rounded-lg shadow-md h-full cursor-pointer">
                        <p className="text-muted-foreground text-sm mb-4">Definition</p>
                        <p className="text-lg">{flashcard.definition}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-[-50px]">
            <ArrowLeft />
          </CarouselPrevious>
          <CarouselNext className="right-[-50px]">
            <ArrowRight />
          </CarouselNext>
        </Carousel>
        <div className="text-center mt-4 text-muted-foreground flex items-center justify-center gap-2">
            <FlipHorizontal className="w-4 h-4"/>
            <p>Click on a card to flip it.</p>
        </div>
      </CardContent>
    </Card>
  );
}
