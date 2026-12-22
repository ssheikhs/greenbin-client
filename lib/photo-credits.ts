// Photos bundled in /public/images. All taken in Bangladesh and hosted on Wikimedia Commons.
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`

export const PHOTO_CREDITS = [
  {
    file: "/images/hero.jpg",
    subject: "Waste collection rickshaw, Banani, Dhaka",
    author: "Kritzolina",
    license: "CC BY-SA 4.0",
    source: commons("Trash collection via Rickshaw in Banani Model Town 01.jpg"),
  },
  {
    file: "/images/about.jpg",
    subject: "Sanitation workers, Shyampur, Dhaka",
    author: "Press Information Department",
    license: "Public domain",
    source: commons("Dhaka South City Corporation workers removing waste Eid ul-Azha Shyampur 2019-08-12 (PID-0037433).jpg"),
  },
  {
    file: "/images/auth.jpg",
    subject: "Waste collection rickshaw, Rajshahi",
    author: "ROCKY",
    license: "CC BY-SA 4.0",
    source: commons("Trash collection Rickshaw in Rajshahi.jpg"),
  },
  {
    file: "/images/categories/plastic.jpg",
    subject: "Empty bottles, Old Dhaka",
    author: "Francisco Anzola",
    license: "CC BY 3.0",
    source: commons("Empty Bottles (212320399).jpeg"),
  },
  {
    file: "/images/categories/paper.jpg",
    subject: "Second-hand book stall",
    author: "Mashkawat.ahsan",
    license: "CC BY-SA 4.0",
    source: commons("Street shop of second hand books.jpg"),
  },
  {
    file: "/images/categories/glass.jpg",
    subject: "Tea glasses, Chittagong",
    author: "Kritzolina",
    license: "CC BY-SA 4.0",
    source: commons("Tea preparation in Chittagong 01.jpg"),
  },
  {
    file: "/images/categories/metal.jpg",
    subject: "Aluminium utensils shop, Khulna",
    author: "TanvirSdq",
    license: "CC BY-SA 4.0",
    source: commons("Cookware and aluminum utensils shop front Khulna bazaar.jpg"),
  },
  {
    file: "/images/categories/ewaste.jpg",
    subject: "Mobile phone charging shop",
    author: "Mahfujur Rahman Nahid",
    license: "CC BY-SA 4.0",
    source: commons("Cell Phone Charging Shop.jpg"),
  },
  {
    file: "/images/categories/organic.jpg",
    subject: "Vegetable seller, Dhaka",
    author: "Wasiul Bahar",
    license: "CC BY-SA 4.0",
    source: commons("Vegetable selling at Dhaka 07.jpg"),
  },
] as const
