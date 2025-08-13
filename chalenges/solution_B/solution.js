const data = [
  { name: "Tutoring", rating: 4.6 },
  { name: "Food Delivery", rating: 4.9 },
  { name: "Tech Support", rating: 4.3 },
  { name: "Child Care", rating: 4.8 },
];

const getTopThreeRatedServices = (services) => {
  return services
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)
    
}

const topServices = getTopThreeRatedServices(data);
console.log(topServices);

