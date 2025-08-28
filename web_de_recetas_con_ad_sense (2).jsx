import React, { useState } from "react";
import { Helmet } from "react-helmet";

const CATEGORIES = ["Entrante", "Plato Principal", "Postre"];

const RECIPES = [
  // --- Italia ---
  { id: 1, title: "Spaghetti alla Carbonara", country: "Italia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?carbonara", description: "Carbonara romana clásica." },
  { id: 2, title: "Pizza Margherita", country: "Italia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?pizza", description: "Pizza napolitana con tomate, mozzarella y albahaca." },
  { id: 3, title: "Lasagna Bolognese", country: "Italia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?lasagna", description: "Capas de pasta con ragú y bechamel." },

  // --- México ---
  { id: 4, title: "Tacos al Pastor", country: "México", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?tacos", description: "Cerdo adobado con piña." },
  { id: 5, title: "Guacamole Fresco", country: "México", category: "Entrante", image: "https://source.unsplash.com/400x300/?guacamole", description: "Aguacate con tomate y lima." },
  { id: 6, title: "Enchiladas Rojas", country: "México", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?enchiladas", description: "Tortillas rellenas bañadas en salsa roja." },

  // --- Japón ---
  { id: 7, title: "Ramen Shoyu", country: "Japón", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?ramen", description: "Caldo de pollo con salsa de soja." },
  { id: 8, title: "Sushi Nigiri", country: "Japón", category: "Entrante", image: "https://source.unsplash.com/400x300/?sushi", description: "Arroz sazonado con pescado fresco." },
  { id: 9, title: "Okonomiyaki", country: "Japón", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?okonomiyaki", description: "Tortilla japonesa con repollo." },

  // --- Perú ---
  { id: 10, title: "Ceviche Clásico", country: "Perú", category: "Entrante", image: "https://source.unsplash.com/400x300/?ceviche", description: "Pescado blanco marinado en lima." },
  { id: 11, title: "Lomo Saltado", country: "Perú", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?lomo-saltado", description: "Salteado de ternera con cebolla y tomate." },
  { id: 12, title: "Ají de Gallina", country: "Perú", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?aji-de-gallina", description: "Pollo desmenuzado en crema de ají amarillo." },

  // --- España ---
  { id: 13, title: "Paella Valenciana", country: "España", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?paella", description: "Arroz con pollo, conejo y verduras." },
  { id: 14, title: "Tortilla de Patatas", country: "España", category: "Entrante", image: "https://source.unsplash.com/400x300/?tortilla-española", description: "Clásica tortilla española de patatas y huevo." },
  { id: 15, title: "Gazpacho Andaluz", country: "España", category: "Entrante", image: "https://source.unsplash.com/400x300/?gazpacho", description: "Sopa fría de tomate, pepino y pimiento." },

  // --- Francia ---
  { id: 16, title: "Coq au Vin", country: "Francia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?coq-au-vin", description: "Pollo guisado en vino tinto." },
  { id: 17, title: "Quiche Lorraine", country: "Francia", category: "Entrante", image: "https://source.unsplash.com/400x300/?quiche", description: "Tarta salada con bacon y queso." },
  { id: 18, title: "Crème Brûlée", country: "Francia", category: "Postre", image: "https://source.unsplash.com/400x300/?creme-brulee", description: "Postre de crema con caramelo." },

  // --- Tailandia ---
  { id: 19, title: "Pad Thai", country: "Tailandia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?pad-thai", description: "Fideos de arroz salteados con tamarindo." },
  { id: 20, title: "Curry Verde", country: "Tailandia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?green-curry", description: "Curry picante con leche de coco." },
  { id: 21, title: "Som Tam", country: "Tailandia", category: "Entrante", image: "https://source.unsplash.com/400x300/?som-tam", description: "Ensalada de papaya verde." },

  // --- India ---
  { id: 22, title: "Pollo Tikka Masala", country: "India", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?tikka-masala", description: "Pollo en salsa cremosa especiada." },
  { id: 23, title: "Biryani", country: "India", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?biryani", description: "Arroz especiado con carne o verduras." },
  { id: 24, title: "Samosas", country: "India", category: "Entrante", image: "https://source.unsplash.com/400x300/?samosa", description: "Empanadillas fritas rellenas de verduras." },

  // --- Turquía ---
  { id: 25, title: "Kebab de Cordero", country: "Turquía", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?kebab", description: "Brochetas de cordero especiado." },
  { id: 26, title: "Baklava", country: "Turquía", category: "Postre", image: "https://source.unsplash.com/400x300/?baklava", description: "Dulce de masa filo, nueces y miel." },
  { id: 27, title: "Meze Variado", country: "Turquía", category: "Entrante", image: "https://source.unsplash.com/400x300/?meze", description: "Entrantes fríos y calientes." },

  // --- Marruecos ---
  { id: 28, title: "Cuscús Real", country: "Marruecos", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?couscous", description: "Cuscús con verduras, garbanzos y carne." },
  { id: 29, title: "Tajín de Pollo al Limón", country: "Marruecos", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?tagine", description: "Pollo con aceitunas y limón en tajín." },
  { id: 30, title: "Pastela", country: "Marruecos", category: "Postre", image: "https://source.unsplash.com/400x300/?pastilla", description: "Hojaldre relleno de carne y especias." },

  // --- China ---
  { id: 31, title: "Arroz Frito Yangzhou", country: "China", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?fried-rice", description: "Arroz frito con gambas, cerdo y verduras." },
  { id: 32, title: "Pato Pekín", country: "China", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?peking-duck", description: "Pato laqueado con salsa hoisin." },
  { id: 33, title: "Dim Sum", country: "China", category: "Entrante", image: "https://source.unsplash.com/400x300/?dim-sum", description: "Variedad de empanadillas al vapor." },

  // --- Grecia ---
  { id: 34, title: "Moussaka", country: "Grecia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?moussaka", description: "Lasaña griega con berenjena y carne." },
  { id: 35, title: "Souvlaki", country: "Grecia", category: "Plato Principal", image: "https://source.unsplash.com/400x300/?souvlaki", description: "Brochetas de carne marinada." },
  { id: 36, title: "Ensalada Griega", country: "Grecia", category: "Entrante", image: "https://source.unsplash.com/400x300/?greek-salad", description: "Ensalada con tomate, pepino, feta y aceitunas." },
];

export default function App() {
  const [filterCategory, setFilterCategory] = useState("Todos");

  const filteredRecipes =
    filterCategory === "Todos"
      ? RECIPES
      : RECIPES.filter((r) => r.category === filterCategory);

  return (
    <div>
      <Helmet>
        <title>GastroMundo – Recetas Internacionales</title>
      </Helmet>
      <h1 className="text-xl font-bold mb-2">GastroMundo – Recetas Top</h1>
      <div className="mb-4">
        <label className="mr-2 font-semibold">Filtrar por categoría:</label>
        <select
          className="border rounded p-1"
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="Todos">Todos</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredRecipes.map((r) => (
          <div key={r.id} className="border rounded-lg overflow-hidden shadow">
            <img src={r.image} alt={r.title} className="w-full h-40 object-cover" />
            <div className="p-2">
              <h2 className="font-semibold">{r.title}</h2>
              <p className="text-sm text-gray-600">{r.country} – {r.category}</p>
              <p className="text-sm">{r.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
