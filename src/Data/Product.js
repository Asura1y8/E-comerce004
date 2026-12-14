export const DISCOUNT_RATE = 0.15;
export const DISCOUNT_PERCENT = 15;

export function getSalePrice(product) {
  if (typeof product.salePrice === 'number') return product.salePrice;
  return Number((product.price * (1 - DISCOUNT_RATE)).toFixed(2));
}

const products = [
  {
    id: 1,
    name: "Asus Rog Strix",
    price: 1599.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 1359.15,
    qty: 0,
    spec: "Intel Core Ultra 9 / Ryzen 9 HX, NVIDIA GeForce RTX 4070/5070+, 16GB-32GB RAM, 1TB SSD, 16\"/17\" high-refresh display",
    image: "https://i.pinimg.com/1200x/38/a4/c3/38a4c3171fde68bbb5e301a66f471053.jpg"
  },
  {
    id: 2,
    name: "MSI Thin 15",
    price: 899.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 764.15,
    qty: 15,
    spec: "Intel Core i7-12650H, NVIDIA GeForce RTX 4050 6GB, 16GB DDR4, 1TB NVMe SSD, 15.6\" FHD 144Hz, 1.86 kg",
    image: "https://i.pinimg.com/736x/78/42/5d/78425d9997b46ec4b040eecf4b106b9a.jpg"
  },
  {
    id: 3,
    name: "MacBook Air M3",
    price: 1099.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 934.15,
    qty: 25,
    spec: "Apple M3 8-core CPU / 8-core GPU, 8GB-16GB Unified Memory, 256GB SSD, 13.6\" Liquid Retina, 1.24 kg",
    image: "https://i.pinimg.com/1200x/e1/7a/76/e17a768e35baa4a2d3bac615f2324105.jpg"
  },
  {
    id: 4,
    name: "Lenovo Legion 5",
    price: 1299.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 1104.15,
    qty: 12,
    spec: "AMD Ryzen 7 / Intel Core i7, NVIDIA GeForce RTX 3060/3070/5070, 16GB-32GB RAM, 512GB-1TB SSD, 15\"/15.6\" display",
    image: "https://i.pinimg.com/736x/92/5f/b2/925fb2adfcedea32edb93abd23a33eac.jpg"
  },
  {
    id: 5,
    name: "Acer Predator Helios",
    price: 1450.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 1232.50,
    qty: 10,
    spec: "Intel Core i9-14900HX / Core Ultra 9, NVIDIA GeForce RTX 4080 / RTX 5070, 16\" WQXGA display, Wi-Fi 6E/7",
    image: "https://i.pinimg.com/736x/19/d2/b5/19d2b5797d55207767a5b5078d1d4dce.jpg"
  },
  {
    id: 6,
    name: "Dell XPS 13",
    price: 1199.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 1019.15,
    qty: 18,
    spec: "Intel Core 5 / i7, Intel integrated graphics, 16GB RAM, 512GB SSD, 13.4\" 2560x1440 120Hz display, 1.0-1.29 kg",
    image: "https://i.pinimg.com/1200x/23/36/87/233687399ac833927967415ef9748d04.jpg"
  },
  {
    id: 7,
    name: "HP Victus 16",
    price: 950.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 807.50,
    qty: 22,
    spec: "AMD Ryzen 7 8845H / Intel Core i5-13500HX, NVIDIA GeForce RTX 4050/4070, 16GB-32GB RAM, 512GB-1TB SSD, 16\" display",
    image: "https://i.pinimg.com/1200x/db/d4/39/dbd43979427eb712a4e6920045dfbb20.jpg"
  },

  {
    id:8,
    name:"Asus VIVOBOOK GO 15 OLED",
    price:1599.00,
    discountPercent: DISCOUNT_PERCENT,
    salePrice: 1409.00,
    qty:10,
    spec:"AMD Ryzen 5 7520U,AMD Radeon 610M, 16GB-32GB RAM, 512GB-1TB SSD, 15\" Display",
    image:'https://i.pinimg.com/736x/6b/a9/38/6ba938548e998e773008b76007982bb8.jpg'
  }
];

export default products;
