/**
 * Definitions and helpers for utils.
 */

import { Coffee, Utensils, Pizza, Sandwich, Cookie, IceCream, Cake, Apple, Drumstick, Salad, Soup, GlassWater, Donut, Grape, Milk, Beer, Coffee as CoffeeIcon } from "lucide-react";

// ─── Category Icon Mapping

/**
 * Loads category icon.
 */
export const getCategoryIcon = (categoryName) => {
  const name = categoryName?.toLowerCase() || "";
  
  const iconMap = {
    'pizza': Pizza,
    'pizzas': Pizza,
    'sandwich': Sandwich,
    'sandwiches': Sandwich,
    'burger': Drumstick,
    'burgers': Drumstick,
    'snack': Cookie,
    'snacks': Cookie,
    'ice cream': IceCream,
    'icecream': IceCream,
    'dessert': Cake,
    'desserts': Cake,
    'cake': Cake,
    'cakes': Cake,
    'fruit': Apple,
    'fruits': Apple,
    'salad': Salad,
    'salads': Salad,
    'soup': Soup,
    'soups': Soup,
    'drink': Coffee,
    'drinks': Coffee,
    'beverage': Coffee,
    'beverages': Coffee,
    'juice': Grape,
    'juices': Grape,
    'milk': Milk,
    'dairy': Milk,
    'donut': Donut,
    'donuts': Donut,
    'pastry': Cake,
    'bread': Sandwich,
    'meat': Drumstick,
    'chicken': Drumstick,
    'fish': Drumstick,
    'vegetable': Salad,
    'veggie': Salad,
    'water': GlassWater,
    'soda': Beer,
    'coffee': CoffeeIcon,
    'tea': CoffeeIcon,
  };
  
  const Icon = iconMap[name] || Utensils;
  return Icon;
};
