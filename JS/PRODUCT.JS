
const shoes = [
    // 1–6: TRENDING PRODUCTS
    {
        id: "shoe01",
        name: "Palermo Sneakers",
        category: "Unisex Sneakers",
        price: 7999,
        oldPrice: null,
        description: "Unisex Sneakers",
        images: ["IMAGES/SHOESP/SHOES1.png"]
    },
    {
        id: "shoe02",
        name: "Inverse Mimikyu Pokémon",
        category: "Inspired Sneakers",
        price: 11999,
        oldPrice: null,
        description: "Inspired Sneakers",
        images: ["IMAGES/SHOESP/SHOES2.png"]
    },
    {
        id: "shoe03",
        name: "Blktop Rider Suede Sneakers",
        category: "Speedcat Style",
        price: 10999,
        oldPrice: null,
        description: "Speedcat Style",
        images: ["IMAGES/SHOESP/SHOES3.png"]
    },
    {
        id: "shoe04",
        name: "Porsche Legacy RBD Sneakers",
        category: "PORSCHE Shoes",
        price: 4499,
        oldPrice: null,
        description: "PORSCHE Shoes",
        images: ["IMAGES/SHOESP/SHOES4.png"]
    },
    {
        id: "shoe05",
        name: "Speedcat Women's Ballet Shoes",
        category: "Women's Sneakers",
        price: 4999,
        oldPrice: null,
        description: "Women's Sneakers",
        images: ["IMAGES/SHOESP/SHOES5.png"]
    },
    {
        id: "shoe06",
        name: "Fade LS Y2K Sneakers",
        category: "Women's Sneakers",
        price: 9999,
        oldPrice: null,
        description: "Women's Sneakers",
        images: ["IMAGES/SHOESP/SHOES6.png"]
    },

    // 7–8: PERFORMANCE FAVOURITES
    {
        id: "shoe07",
        name: "Velocity Nitro",
        category: "Performance Running Shoes",
        price: 2499,
        oldPrice: null,
        description: "Everyday comfort, every stride.",
        images: ["IMAGES/SHOESP/SHOES7.png"]
    },
    {
        id: "shoe08",
        name: "Marathon Season",
        category: "Performance Running Shoes",
        price: 2799,
        oldPrice: null,
        description: "FAST-R3 & DEVIATE ELITE 4",
        images: ["IMAGES/SHOESP/SHOES8.png"]
    },

    // 9–14: SLIDES
    {
        id: "shoe09",
        name: "NOSH EASE",
        category: "Everyday Slides",
        price: 799,
        oldPrice: null,
        description: "Everyday Slides",
        images: ["IMAGES/SHOESP/SHOES9.png"]
    },
    {
        id: "shoe10",
        name: "NOSH COMFORT",
        category: "Casual Slides",
        price: 999,
        oldPrice: null,
        description: "Casual Slides",
        images: ["IMAGES/SHOESP/SHOES10.png"]
    },
    {
        id: "shoe11",
        name: "NOSH SPORT",
        category: "Sports Slides",
        price: 899,
        oldPrice: null,
        description: "Sports Slides",
        images: ["IMAGES/SHOESP/SHOES11.png"]
    },
    {
        id: "shoe12",
        name: "NOSH CLOUD",
        category: "Comfort Slides",
        price: 1099,
        oldPrice: null,
        description: "Comfort Slides",
        images: ["IMAGES/SHOESP/SHOES12.png"]
    },
    {
        id: "shoe13",
        name: "NOSH MOVE",
        category: "Casual Slides",
        price: 1199,
        oldPrice: null,
        description: "Casual Slides",
        images: ["IMAGES/SHOESP/SHOES13.png"]
    },
    {
        id: "shoe14",
        name: "NOSH CORE",
        category: "Everyday Slides",
        price: 899,
        oldPrice: null,
        description: "Everyday Slides",
        images: ["IMAGES/SHOESP/SHOES14.png"]
    },

    // 15–20: RUNNING SHOES
    {
        id: "shoe15",
        name: "NOSH PACE",
        category: "Running Shoes",
        price: 2999,
        oldPrice: null,
        description: "Running Shoes",
        images: ["IMAGES/SHOESP/SHOES15.png"]
    },
    {
        id: "shoe16",
        name: "NOSH SPEED",
        category: "Running Shoes",
        price: 3299,
        oldPrice: null,
        description: "Running Shoes",
        images: ["IMAGES/SHOESP/SHOES16.png"]
    },
    {
        id: "shoe17",
        name: "NOSH FLEX",
        category: "Training Shoes",
        price: 2799,
        oldPrice: null,
        description: "Training Shoes",
        images: ["IMAGES/SHOESP/SHOES17.png"]
    },
    {
        id: "shoe18",
        name: "NOSH ACTIVE",
        category: "Running Shoes",
        price: 3499,
        oldPrice: null,
        description: "Running Shoes",
        images: ["IMAGES/SHOESP/SHOES18.png"]
    },
    {
        id: "shoe19",
        name: "NOSH MOTION",
        category: "Running Shoes",
        price: 3099,
        oldPrice: null,
        description: "Running Shoes",
        images: ["IMAGES/SHOESP/SHOES19.png"]
    },
    {
        id: "shoe20",
        name: "NOSH SPRINT",
        category: "Running Shoes",
        price: 3599,
        oldPrice: null,
        description: "Running Shoes",
        images: ["IMAGES/SHOESP/SHOES20.png"]
    },

    // 21–26: SNEAKERS
    {
        id: "shoe21",
        name: "NOSH STREET",
        category: "Men's Sneakers",
        price: 2499,
        oldPrice: null,
        description: "Men's Sneakers",
        images: ["IMAGES/SHOESP/SHOES21.png"]
    },
    {
        id: "shoe22",
        name: "NOSH CLASSIC",
        category: "Casual Sneakers",
        price: 2799,
        oldPrice: null,
        description: "Casual Sneakers",
        images: ["IMAGES/SHOESP/SHOES22.png"]
    },
    {
        id: "shoe23",
        name: "NOSH COURT",
        category: "Unisex Sneakers",
        price: 2299,
        oldPrice: null,
        description: "Unisex Sneakers",
        images: ["IMAGES/SHOESP/SHOES23.png"]
    },
    {
        id: "shoe24",
        name: "NOSH URBAN",
        category: "Men's Sneakers",
        price: 2999,
        oldPrice: null,
        description: "Men's Sneakers",
        images: ["IMAGES/SHOESP/SHOES24.png"]
    },
    {
        id: "shoe25",
        name: "NOSH FLEX",
        category: "Everyday Sneakers",
        price: 2599,
        oldPrice: null,
        description: "Everyday Sneakers",
        images: ["IMAGES/SHOESP/SHOES25.png"]
    },
    {
        id: "shoe26",
        name: "NOSH EDGE",
        category: "Street Sneakers",
        price: 3199,
        oldPrice: null,
        description: "Street Sneakers",
        images: ["IMAGES/SHOESP/SHOES26.png"]
    },

    // 27–28: SPECIAL COLLECTION
    {
        id: "shoe27",
        name: "NOSH MOTO SHOES",
        category: "Riding Cargo Shoes",
        price: 2199,
        oldPrice: null,
        description: "Riding Cargo Shoes",
        images: ["IMAGES/SHOESP/SHOES27.png"]
    },
    {
        id: "shoe28",
        name: "NxSM Signature Sneakers",
        category: "Streetwear Sneakers",
        price: 3499,
        oldPrice: null,
        description: "Streetwear Sneakers",
        images: ["IMAGES/SHOESP/SHOES28.png"]
    },

    // 29–32: MEN'S SHOES
    {
        id: "shoe29",
        name: "NOSH RUNNER",
        category: "Men's Shoes",
        price: 2499,
        oldPrice: null,
        description: "Men's Shoes",
        images: ["IMAGES/SHOESP/SHOES29.png"]
    },
    {
        id: "shoe30",
        name: "NOSH STREET",
        category: "Men's Shoes",
        price: 2799,
        oldPrice: null,
        description: "Men's Shoes",
        images: ["IMAGES/SHOESP/SHOES30.png"]
    },
    {
        id: "shoe31",
        name: "NOSH CLASSIC",
        category: "Men's Shoes",
        price: 2299,
        oldPrice: null,
        description: "Men's Shoes",
        images: ["IMAGES/SHOESP/SHOES31.png"]
    },
    {
        id: "shoe32",
        name: "NOSH SPORT",
        category: "Men's Shoes",
        price: 2999,
        oldPrice: null,
        description: "Men's Shoes",
        images: ["IMAGES/SHOESP/SHOES32.png"]
    },

    // 33–36: WOMEN'S SHOES
    {
        id: "shoe33",
        name: "NOSH RUNNER",
        category: "Women's Shoes",
        price: 2499,
        oldPrice: null,
        description: "Women's Shoes",
        images: ["IMAGES/SHOESP/SHOES33.png"]
    },
    {
        id: "shoe34",
        name: "NOSH STREET",
        category: "Women's Shoes",
        price: 2799,
        oldPrice: null,
        description: "Women's Shoes",
        images: ["IMAGES/SHOESP/SHOES34.png"]
    },
    {
        id: "shoe35",
        name: "NOSH CLASSIC",
        category: "Women's Shoes",
        price: 2299,
        oldPrice: null,
        description: "Women's Shoes",
        images: ["IMAGES/SHOESP/SHOES35.png"]
    },
    {
        id: "shoe36",
        name: "NOSH SPORT",
        category: "Women's Shoes",
        price: 2999,
        oldPrice: null,
        description: "Women's Shoes",
        images: ["IMAGES/SHOESP/SHOES36.png"]
    },

    // 37–40: KIDS' SHOES
    {
        id: "shoe37",
        name: "NOSH RUNNER",
        category: "Baby Boys' Shoes",
        price: 1499,
        oldPrice: null,
        description: "Baby shoes - Boys",
        images: ["IMAGES/SHOESP/SHOES37.png"]
    },
    {
        id: "shoe38",
        name: "NOSH STREET",
        category: "Baby Boys' Shoes",
        price: 1699,
        oldPrice: null,
        description: "Baby shoes - Boys",
        images: ["IMAGES/SHOESP/SHOES38.png"]
    },
    {
        id: "shoe39",
        name: "NOSH PLAY",
        category: "Baby Girls' Shoes",
        price: 1299,
        oldPrice: null,
        description: "Baby shoes - Girls",
        images: ["IMAGES/SHOESP/SHOES39.png"]
    },
    {
        id: "shoe40",
        name: "NOSH SPORT",
        category: "Baby Girls' Shoes",
        price: 1799,
        oldPrice: null,
        description: "Baby shoes - Girls",
        images: ["IMAGES/SHOESP/SHOES40.png"]
    },

    // 41: SPORTS SHOES
    {
        id: "shoe41",
        name: "Performance Running Shoes",
        category: "Running Shoes",
        price: 3999,
        oldPrice: null,
        description: "Lightweight. Responsive. Ready to run.",
        images: ["IMAGES/SHOESP/SHOES41.png"]
    },

    // 42: SALE SHOE
    {
        id: "shoe42",
        name: "Everyday Sneakers",
        category: "Footwear",
        price: 1749,
        oldPrice: 2499,
        description: "Everyday Sneakers - 30% OFF",
        images: ["IMAGES/SHOESP/SHOES42.png"]
    }
];

// DEFAULT SHOE SIZES AND COLOURS

shoes.forEach(shoe => {

    const shoeNumber = Number(shoe.id.replace("shoe", ""));

    // KIDS' SHOE SIZES
    if (shoeNumber >= 37 && shoeNumber <= 40) {
        shoe.sizes = [1, 2, 3, 4, 5];
    }

    // ADULT SHOE SIZES
    else {
        shoe.sizes = [6, 7, 8, 9, 10];
    }

    // COLOUR OPTIONS
    shoe.colours = ["Green", "Blue", "Red", "Brown"];

});




const clothes = [

    // 1. PERFORMANCE FEATURE
    {
        id: "cloth01",
        name: "NOT YOUR TYPICAL CITY",
        category: "Football Kit",
        price: 1599,
        oldPrice: null,
        description: "26/27 Man City Home Kit",
        images: ["IMAGES/CLOTHP/CLOTH1.png"]
    },

    // 2. T-SHIRTS
    {
        id: "cloth02", name: "NOSH ESSENTIAL", category: "T-Shirts",
        price: 899, oldPrice: null, description: "Basic T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH2.png"]
    },
    {
        id: "cloth03", name: "NOSH OVERSIZED", category: "T-Shirts",
        price: 1099, oldPrice: null, description: "Oversized T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH3.png"]
    },
    {
        id: "cloth04", name: "NOSH GRAPHIC", category: "T-Shirts",
        price: 1199, oldPrice: null, description: "Printed T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH4.png"]
    },
    {
        id: "cloth05", name: "NOSH ACTIVE", category: "T-Shirts",
        price: 999, oldPrice: null, description: "Sports T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH5.png"]
    },
    {
        id: "cloth06", name: "NOSH CORE", category: "T-Shirts",
        price: 799, oldPrice: null, description: "Classic T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH6.png"]
    },
    {
        id: "cloth07", name: "NOSH STREET", category: "T-Shirts",
        price: 1299, oldPrice: null, description: "Streetwear T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH7.png"]
    },

    // 3. SHIRTS
    {
        id: "cloth08", name: "NOSH COTTON", category: "Shirts",
        price: 799, oldPrice: null, description: "Cotton Crew Neck T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH8.png"]
    },
    {
        id: "cloth09", name: "NOSH OVERSIZED", category: "Shirts",
        price: 1099, oldPrice: null, description: "Relaxed Fit T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH9.png"]
    },
    {
        id: "cloth10", name: "NOSH GRAPHIC", category: "Shirts",
        price: 1299, oldPrice: null, description: "Graphic Print T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH10.png"]
    },
    {
        id: "cloth11", name: "NOSH PERFORMANCE", category: "Shirts",
        price: 999, oldPrice: null, description: "Quick-Dry Sports T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH11.png"]
    },
    {
        id: "cloth12", name: "NOSH POLO", category: "Shirts",
        price: 1199, oldPrice: null, description: "Classic Polo T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH12.png"]
    },
    {
        id: "cloth13", name: "NOSH STREET", category: "Shirts",
        price: 1399, oldPrice: null, description: "Urban Streetwear T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH13.png"]
    },

    // 4. MOTO-WEAR
    {
        id: "cloth14", name: "NOSH RIDER", category: "Moto-Wear",
        price: 2999, oldPrice: null, description: "Classic Riding Jacket",
        images: ["IMAGES/CLOTHP/CLOTH14.png"]
    },
    {
        id: "cloth15", name: "NOSH MOTO", category: "Moto-Wear",
        price: 1899, oldPrice: null, description: "Riding Hoodie",
        images: ["IMAGES/CLOTHP/CLOTH15.png"]
    },
    {
        id: "cloth16", name: "NOSH RACING", category: "Moto-Wear",
        price: 1499, oldPrice: null, description: "Racing Jersey",
        images: ["IMAGES/CLOTHP/CLOTH16.png"]
    },
    {
        id: "cloth17", name: "NOSH THROTTLE", category: "Moto-Wear",
        price: 1099, oldPrice: null, description: "Graphic Moto T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH17.png"]
    },
    {
        id: "cloth18", name: "NOSH RPM", category: "Moto-Wear",
        price: 1799, oldPrice: null, description: "Motorsport Sweatshirt",
        images: ["IMAGES/CLOTHP/CLOTH18.png"]
    },

    // 5. STREETWEAR
    {
        id: "cloth19", name: "NOSH URBAN", category: "Streetwear",
        price: 1899, oldPrice: null, description: "Oversized Street Hoodie",
        images: ["IMAGES/CLOTHP/CLOTH19.png"]
    },
    {
        id: "cloth20", name: "NOSH CARGO", category: "Streetwear",
        price: 1699, oldPrice: null, description: "Relaxed Fit Cargo Pants",
        images: ["IMAGES/CLOTHP/CLOTH20.png"]
    },
    {
        id: "cloth21", name: "NOSH REBEL", category: "Streetwear",
        price: 1199, oldPrice: null, description: "Graphic Street T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH21.png"]
    },
    {
        id: "cloth22", name: "NOSH LAYER", category: "Streetwear",
        price: 2499, oldPrice: null, description: "Urban Zip-Up Jacket",
        images: ["IMAGES/CLOTHP/CLOTH22.png"]
    },
    {
        id: "cloth23", name: "NOSH CULT", category: "Streetwear",
        price: 1599, oldPrice: null, description: "Classic Street Sweatshirt",
        images: ["IMAGES/CLOTHP/CLOTH23.png"]
    },
    {
        id: "cloth24", name: "NOSH DRIFT", category: "Streetwear",
        price: 1399, oldPrice: null, description: "Relaxed Fit Joggers",
        images: ["IMAGES/CLOTHP/CLOTH24.png"]
    },

    // 6. JEANS
    {
        id: "cloth25", name: "NOSH DENIM", category: "Jeans",
        price: 1799, oldPrice: null, description: "Slim Fit Jeans",
        images: ["IMAGES/CLOTHP/CLOTH25.png"]
    },
    {
        id: "cloth26", name: "NOSH STRAIGHT", category: "Jeans",
        price: 1999, oldPrice: null, description: "Straight Fit Jeans",
        images: ["IMAGES/CLOTHP/CLOTH26.png"]
    },
    {
        id: "cloth27", name: "NOSH RELAXED", category: "Jeans",
        price: 2199, oldPrice: null, description: "Relaxed Fit Jeans",
        images: ["IMAGES/CLOTHP/CLOTH27.png"]
    },
    {
        id: "cloth28", name: "NOSH CLASSIC", category: "Jeans",
        price: 1899, oldPrice: null, description: "Classic Denim",
        images: ["IMAGES/CLOTHP/CLOTH28.png"]
    },
    {
        id: "cloth29", name: "NOSH CARGO", category: "Jeans",
        price: 2299, oldPrice: null, description: "Cargo Jeans",
        images: ["IMAGES/CLOTHP/CLOTH29.png"]
    },
    {
        id: "cloth30", name: "NOSH WIDE", category: "Jeans",
        price: 2099, oldPrice: null, description: "Wide Leg Jeans",
        images: ["IMAGES/CLOTHP/CLOTH30.png"]
    },

    // 7. NEW DROPS
    {
        id: "cloth31", name: "NxSM Oversized Tee", category: "New Drops",
        price: 1299, oldPrice: null, description: "Graphic Streetwear",
        images: ["IMAGES/CLOTHP/CLOTH33.png"]
    },
    {
        id: "cloth32", name: "NxSM Essential Hoodie", category: "New Drops",
        price: 2499, oldPrice: null, description: "Oversized Fit",
        images: ["IMAGES/CLOTHP/CLOTH31.png"]
    },
    {
        id: "cloth33", name: "NxSM Baggy Denim", category: "New Drops",
        price: 2199, oldPrice: null, description: "Relaxed Fit",
        images: ["IMAGES/CLOTHP/CLOTH32.png"]
    },

    // 8. STREETWEAR COLLECTION
    {
        id: "cloth34", name: "Core Graphic Tee", category: "Streetwear",
        price: 999, oldPrice: null, description: "Oversized T-Shirt | Black / White",
        images: ["IMAGES/CLOTHP/CLOTH40.png"]
    },
    {
        id: "cloth35", name: "Loose Fit Denim", category: "Streetwear",
        price: 1799, oldPrice: null, description: "Baggy Denim | Washed Blue",
        images: ["IMAGES/CLOTHP/CLOTH38.png"]
    },
    {
        id: "cloth36", name: "Street Statement Tee", category: "Streetwear",
        price: 1099, oldPrice: null, description: "Graphic T-Shirt | Charcoal Grey",
        images: ["IMAGES/CLOTHP/CLOTH36.png"]
    },
    {
        id: "cloth37", name: "Midnight Baggy Jeans", category: "Streetwear",
        price: 1899, oldPrice: null, description: "Baggy Denim | Washed Black",
        images: ["IMAGES/CLOTHP/CLOTH39.png"]
    },
    {
        id: "cloth38", name: "Essential White Tee", category: "Streetwear",
        price: 899, oldPrice: null, description: "Oversized T-Shirt | Off White",
        images: ["IMAGES/CLOTHP/CLOTH41.png"]
    },
    {
        id: "cloth39", name: "Urban Grey Denim", category: "Streetwear",
        price: 1799, oldPrice: null, description: "Baggy Denim | Stone Grey",
        images: ["IMAGES/CLOTHP/CLOTH37.png"]
    },
    {
        id: "cloth40", name: "After Hours Tee", category: "Streetwear",
        price: 1099, oldPrice: null, description: "Oversized T-Shirt | Jet Black",
        images: ["IMAGES/CLOTHP/CLOTH34.png"]
    },
    {
        id: "cloth41", name: "Classic Blue Denim", category: "Streetwear",
        price: 1699, oldPrice: null, description: "Baggy Denim | Vintage Blue",
        images: ["IMAGES/CLOTHP/CLOTH35.png"]
    },

    // 9. MEN'S CLOTHING
    {
        id: "cloth42", name: "ESSENTIAL TEE", category: "Men",
        price: 999, oldPrice: null, description: "Men's Essential T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH42.png"]
    },
    {
        id: "cloth43", name: "CLASSIC HOODIE", category: "Men",
        price: 1799, oldPrice: null, description: "Men's Classic Hoodie",
        images: ["IMAGES/CLOTHP/CLOTH43.png"]
    },
    {
        id: "cloth44", name: "SPORTS JACKET", category: "Men",
        price: 2499, oldPrice: null, description: "Men's Sports Jacket",
        images: ["IMAGES/CLOTHP/CLOTH44.png"]
    },
    {
        id: "cloth45", name: "CASUAL PANTS", category: "Men",
        price: 1499, oldPrice: null, description: "Men's Casual Pants",
        images: ["IMAGES/CLOTHP/CLOTH45.png"]
    },

    // 10. WOMEN'S CLOTHING
    {
        id: "cloth46", name: "ESSENTIAL TEE", category: "Women",
        price: 999, oldPrice: null, description: "Women's Essential T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH46.png"]
    },
    {
        id: "cloth47", name: "CLASSIC HOODIE", category: "Women",
        price: 1799, oldPrice: null, description: "Women's Classic Hoodie",
        images: ["IMAGES/CLOTHP/CLOTH47.png"]
    },
    {
        id: "cloth48", name: "SPORTS JACKET", category: "Women",
        price: 2499, oldPrice: null, description: "Women's Sports Jacket",
        images: ["IMAGES/CLOTHP/CLOTH50.png"]
    },
    {
        id: "cloth49", name: "CASUAL PANTS", category: "Women",
        price: 1499, oldPrice: null, description: "Women's Casual Pants",
        images: ["IMAGES/CLOTHP/CLOTH51.png"]
    },

    // 11. KIDS' CLOTHING
    {
        id: "cloth50", name: "EVERYDAY TEE", category: "Kids",
        price: 599, oldPrice: null, description: "Boys' Everyday T-Shirt",
        images: ["IMAGES/CLOTHP/CLOTH52.png"]
    },
    {
        id: "cloth51", name: "MINI HOODIE", category: "Kids",
        price: 999, oldPrice: null, description: "Boys' Mini Hoodie",
        images: ["IMAGES/CLOTHP/CLOTH53.png"]
    },
    {
        id: "cloth52", name: "SPORTS SET", category: "Kids",
        price: 1199, oldPrice: null, description: "Girls' Sports Set",
        images: ["IMAGES/CLOTHP/CLOTH54.png"]
    },
    {
        id: "cloth53", name: "CASUAL JOGGERS", category: "Kids",
        price: 899, oldPrice: null, description: "Girls' Casual Joggers",
        images: ["IMAGES/CLOTHP/CLOTH55.png"]
    },

    // 12. SPORTSWEAR
    {
        id: "cloth54", name: "Performance T-Shirt", category: "Sportswear",
        price: 999, oldPrice: null, description: "Comfort that keeps you moving",
        images: ["IMAGES/CLOTHP/CLOTH56.png"]
    },
    {
        id: "cloth55", name: "Training Duffle Bag", category: "Sportswear",
        price: 1499, oldPrice: null, description: "Carry your game everywhere",
        images: ["IMAGES/CLOTHP/CLOTH57.png"]
    },
    {
        id: "cloth56", name: "Training Shorts", category: "Sportswear",
        price: 799, oldPrice: null, description: "Freedom in every movement",
        images: ["IMAGES/CLOTHP/CLOTH58.png"]
    },

    // 13. SALE COLLECTION
    {
        id: "cloth57", name: "BLACKHOLE TEE", category: "Sale",
        price: 749, oldPrice: 999, description: "Streetwear",
        images: ["IMAGES/CLOTHP/CLOTH59.png"]
    },
    {
        id: "cloth58", name: "Essential Hoodie", category: "Sale",
        price: 1599, oldPrice: 1999, description: "Sportswear",
        images: ["IMAGES/CLOTHP/CLOTH60.png"]
    },
    {
        id: "cloth59", name: "Relaxed Baggy Jeans", category: "Sale",
        price: 1299, oldPrice: 1999, description: "Denim",
        images: ["IMAGES/CLOTHP/CLOTH61.png"]
    }

];
