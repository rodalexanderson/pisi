"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";

type Animal = {
  id: number;
  name: string;
  home: string;
  image: string;
  homeImage: string; // Add property for home image
};

const animals: Animal[][] = [
  [
    { id: 1, name: "Tortuga", home: "Beach", image: "/tortuga.svg", homeImage: "/mar.svg" },
    { id: 2, name: "Conejo", home: "Cueva", image: "/conejo.svg", homeImage: "/cuevaconejo.svg" },
    { id: 3, name: "Pollo", home: "Nest", image: "/pollo.svg", homeImage: "/gallinero.svg" },
  ],
  [
    { id: 4, name: "Leon", home: "Savannah", image: "/leon.svg", homeImage: "/savana.svg" },
    { id: 5, name: "Oso", home: "Cave", image: "/oso.svg", homeImage: "/cuevaOso.svg" }, 
    { id: 6, name: "Mono", home: "Tree", image: "/mono.svg", homeImage: "/jungla.svg" },
  ],
  [
    { id: 7, name: "Águila", home: "Savannah", image: "/aguila.svg", homeImage: "/nidoAguila.svg" },
    { id: 8, name: "Hipopótamo", home: "Beach", image: "/hipopotamo.svg", homeImage: "/estanque.svg" },
    { id: 9, name: "Caballo", home: "Tree", image: "/caballo.svg", homeImage: "/pradera.svg" },
  ],
  [
    { id: 10, name: "Gato", home: "Savannah", image: "/gato.svg", homeImage: "/camaGato.svg" },
    { id: 11, name: "Foca", home: "Beach", image: "/foca.svg", homeImage: "/hielofoca.svg" },
    { id: 12, name: "Unicornio", home: "Tree", image: "/unicornio.svg", homeImage: "/fantasia.svg" },
  ],
];

export default function DragAndDropGame() {
  const [currentPage, setCurrentPage] = useState(0);
  const [placedAnimals, setPlacedAnimals] = useState<{ [key: number]: string | null }>({});
  const [draggingAnimal, setDraggingAnimal] = useState<Animal | null>(null);

  const currentAnimals = animals[currentPage];

  const handleDragStart = (animal: Animal) => {
    setDraggingAnimal(animal);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, home: string) => {
    e.preventDefault();

    if (draggingAnimal && draggingAnimal.home === home) {
      setPlacedAnimals((prev) => ({ ...prev, [draggingAnimal.id]: home }));
    } else {
      alert("Incorrecto. Intenta de nuevo.");
    }
    setDraggingAnimal(null);
  };

  const imageSize = 500;

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card className="mb-4">
        <CardHeader>
          <CardTitle className="text-2xl">Para mi pisi</CardTitle>
          <h1>Zoe Ibarra Hirasako</h1>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            {currentAnimals.map((animal) => (
              <motion.div
                key={animal.id}
                draggable={!placedAnimals[animal.id]}
                onDragStart={() => handleDragStart(animal)}
                className={`p-4 rounded-lg bg-transparent border-2 border-dashed relative ${placedAnimals[animal.id] ? 'opacity-0' : ''}`}
                whileDrag={{ scale: 1.1 }}
                style={{ position: "relative" }}
              >
                {!placedAnimals[animal.id] && (
                  <>
                    <Image
                      src={animal.image}
                      alt={animal.name}
                      width={500}
                      height={500}
                      style={{ zIndex: 1 }}
                    />
                    <p className="mt-2 text-center">{animal.name}</p>
                  </>
                )}
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4 mx-auto">
            {currentAnimals.map((animal) => (
              <div
                key={animal.home}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, animal.home)}
                className="p-4 rounded-lg bg-gray-100 border-2 border-dashed flex flex-col items-center justify-center relative h-[250px] w-[250px] mx-auto"
                style={{ backgroundImage: `url(${animal.homeImage})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat' }}
              >
                {placedAnimals[animal.id] === animal.home && (
                  <Image
                    src={animal.image}
                    alt={animal.name}
                    width={300}
                    height={300}
                    className=" animate-bounce"
                    style={{ zIndex: 2 }}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-between">
        <Button onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}>
          <ArrowLeft className="mr-2" /> Anterior
        </Button>
        <Button onClick={() => setCurrentPage((prev) => Math.min(prev + 1, animals.length - 1))}>
          Siguiente <ArrowRight className="ml-2" />
        </Button>
      </div>
      <p className="text-center">Con amor, papá</p>
    </div>
  );
}
