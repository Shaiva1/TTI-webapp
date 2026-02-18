// src/data/products.ts

export type ProductItem = {
  id: number;
  name: string;
  image: string;
};

export type ProductCategory = {
  category: string;
  description: string;
  items: ProductItem[];
};

const defaultImage = "/images/default-product.png";

export const products: ProductCategory[] = [
 {
  category: "Mens Trunk",
  description:
    "Our range of products include Magnato Flexy Lycra Trunk, 9X Bolt Interlock Trunk, 9X Bolt Mini Trunk, Bullet Interlock Pocket Trunk and Magnato Premium Mini Trunk.",
  items: [
    {
      id: 1,
      name: "Magnato Flexy Lycra Trunk",
      image: "/images/men/magnato-flexy-lycra-trunk.png"
    },
    {
      id: 2,
      name: "9X Bolt Interlock Trunk",
      image: defaultImage
    },
    {
      id: 3,
      name: "9X Bolt Mini Trunk",
      image: "/images/men/9x-bolt-mini-trunk.png"
    },
    {
  id: 4,
  name: "Bullet Interlock Pocket Trunk",
  image: "/images/men/bullet-interlock-pocket-trunk.png"
},
    {
      id: 5,
      name: "Magnato Premium Mini Trunk",
      image: defaultImage
    }
  ]
},
  {
  category: "Mens Vest",
  description:
    "Pioneers in the industry, we offer Magnato Premium White RN Vest, Magnato Gold Men GRS Vest, Magnato Gold Fine Vest, Magnato Premium White Vest and 9X Bolt Gym Vest from India.",
  items: [
    {
      id: 6,
      name: "Magnato Premium White RN Vest",
      image: "/images/men/magnato-premium-white-rn-vest.png"
    },
    {
      id: 7,
      name: "Magnato Gold Men GRS Vest",
      image: defaultImage
    },
    {
      id: 8,
      name: "Magnato Gold Fine Vest",
      image: defaultImage
    },
    {
      id: 9,
      name: "Magnato Premium White Vest",
      image: defaultImage
    },
    {
      id: 10,
      name: "9X Bolt Gym Vest",
      image: defaultImage
    }
  ]
},

  {
    category: "Mens Brief",
    description:
      "Providing you the best range of Magnato Gentex French Cut Pipin Brief, Bullet French Cut Pipin Brief and Bullet French Cut Men Brief with effective & timely delivery.",
    items: [
      { id: 11, name: "Magnato Gentex French Cut Pipin Brief", image: defaultImage },
      { id: 12, name: "Bullet French Cut Pipin Brief", image: defaultImage },
      { id: 13, name: "Bullet French Cut Men Brief", image: defaultImage }
    ]
  },
  {
    category: "Kids Trunk",
    description:
      "Our product range includes a wide range of Magnato Champ Mini Trunk and Magnato Champ Long Trunk.",
    items: [
      { id: 14, name: "Magnato Champ Mini Trunk", image: defaultImage },
      { id: 15, name: "Magnato Champ Long Trunk", image: defaultImage }
    ]
  },
  {
    category: "Kids Vest",
    description:
      "Our range of products include Magnato Champ White Vest and Magnato Champ Kids Vest.",
    items: [
      {
        id: 16,
        name: "Magnato Champ Kids Vest",
        image: "/images/kids/magnato-champ-vest.png"
      }
    ]
  },
  {
    category: "Ladies Panty",
    description:
      "Leading Manufacturer of Women EMA Sweetline Print Panties and EMA Sweetline Plain Panties from Kolkata.",
    items: [
      { id: 17, name: "Women EMA Sweetline Print Panties", image: defaultImage },
      { id: 18, name: "EMA Sweetline Plain Panties", image: defaultImage }
    ]
  },
  {
    category: "Printed Bloomer",
    description:
      "Manufacturer of a wide range of products which include EMA Sweetline Print Bloomer.",
    items: [
      { id: 19, name: "EMA Sweetline Print Bloomer", image: defaultImage }
    ]
  }
];
