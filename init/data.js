
const sampleListings = [

     

    {
        title: "Luxury Beach Villa in Goa",
        description: "Enjoy a relaxing stay in this beautiful beachside villa with a private pool and stunning views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811"
        },
        price: 6500,
        maxGuests: 6,
        location: "Candolim, Goa",
        country: "India",
        category: "Homes"
    },
    {
        title: "Cozy Apartment in Hyderabad",
        description: "A modern and comfortable apartment close to restaurants, shopping and popular attractions.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
        },
        price: 2800,
        maxGuests: 4,
        location: "Madhapur, Hyderabad",
        country: "India",
        category: "Homes"
    },
    {
        title: "Traditional Haveli in Jaipur",
        description: "Experience Rajasthan's royal architecture in this charming traditional haveli.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f"
        },
        price: 4200,
        maxGuests: 5,
        location: "Jaipur, Rajasthan",
        country: "India",
        category: "Homes"
    },
    {
        title: "Mountain Cottage in Manali",
        description: "Wake up to beautiful mountain views in this peaceful wooden cottage.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 3500,
        maxGuests: 4,
        location: "Manali, Himachal Pradesh",
        country: "India",
        category: "Homes"
    },
    {
        title: "Backwater Villa in Kerala",
        description: "A peaceful villa surrounded by greenery and the beautiful Kerala backwaters.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
        },
        price: 5500,
        maxGuests: 6,
        location: "Alleppey, Kerala",
        country: "India",
        category: "Homes"
    },
    {
        title: "Luxury Apartment in Mumbai",
        description: "A stylish apartment with beautiful city views, modern interiors and easy access to popular attractions.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
        },
        price: 4800,
        maxGuests: 4,
        location: "Bandra, Mumbai",
        country: "India",
        category: "Homes"
    },
    {
        title: "Heritage Stay in Udaipur",
        description: "Enjoy a royal stay in a beautiful heritage property overlooking the charming streets of Udaipur.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1613977257363-707ba9348227"
        },
        price: 5200,
        maxGuests: 5,
        location: "Udaipur, Rajasthan",
        country: "India",
        category: "Homes"
    },
    {
        title: "Peaceful Cottage in Ooty",
        description: "A cosy cottage surrounded by green hills, tea gardens and fresh mountain air.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 3200,
        maxGuests: 4,
        location: "Ooty, Tamil Nadu",
        country: "India",
        category: "Homes"
    },
    {
        title: "Modern Studio in Bengaluru",
        description: "A comfortable modern studio perfect for couples and solo travellers visiting Bengaluru.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
        },
        price: 2500,
        maxGuests: 2,
        location: "Indiranagar, Bengaluru",
        country: "India",
        category: "Homes"
    },
    {
        title: "Luxury Desert Camp in Jaisalmer",
        description: "Experience the magic of Rajasthan with a comfortable desert stay and beautiful sand dune views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1548013146-72479768bada"
        },
        price: 4000,
        maxGuests: 3,
        location: "Jaisalmer, Rajasthan",
        country: "India",
        category: "Homes"
    },

    // =========================
    // EXPERIENCES (10 LISTINGS)
    // =========================

    {
        title: "Goa Sunset Boat Experience",
        description: "Enjoy a memorable boat ride and watch the beautiful sunset along the Goan coastline.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
        },
        price: 1200,
        maxGuests: 8,
        location: "Panaji, Goa",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Jaipur Heritage Walking Tour",
        description: "Explore Jaipur's colourful streets, historic buildings and local culture with a guide.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a"
        },
        price: 1500,
        maxGuests: 10,
        location: "Jaipur, Rajasthan",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Kerala Traditional Cooking Class",
        description: "Learn to prepare authentic Kerala dishes using traditional ingredients and techniques.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1556911220-bff31c812dba"
        },
        price: 1800,
        maxGuests: 6,
        location: "Kochi, Kerala",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Rishikesh River Rafting",
        description: "Enjoy an exciting river rafting adventure surrounded by the Himalayan landscape.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed"
        },
        price: 2000,
        maxGuests: 8,
        location: "Rishikesh, Uttarakhand",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Hyderabad Food Walk",
        description: "Discover the flavours of Hyderabad through its famous street food and local cuisine.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641"
        },
        price: 999,
        maxGuests: 10,
        location: "Charminar, Hyderabad",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Taj Mahal Sunrise Tour",
        description: "Witness the breathtaking beauty of the Taj Mahal during an early morning guided tour.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1564507592333-c60657eea523"
        },
        price: 1800,
        maxGuests: 10,
        location: "Agra, Uttar Pradesh",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Mumbai Street Food Tour",
        description: "Discover Mumbai's famous street food and taste delicious local specialities.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
        },
        price: 1200,
        maxGuests: 8,
        location: "Mumbai, Maharashtra",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Darjeeling Tea Garden Walk",
        description: "Explore beautiful tea gardens and learn about the art of making Darjeeling tea.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1563911892437-1feda0179e1b"
        },
        price: 1500,
        maxGuests: 6,
        location: "Darjeeling, West Bengal",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Rajasthan Camel Safari",
        description: "Enjoy a traditional camel safari through the golden desert landscapes of Rajasthan.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35"
        },
        price: 2200,
        maxGuests: 6,
        location: "Jaisalmer, Rajasthan",
        country: "India",
        category: "Experiences"
    },
    {
        title: "Alleppey Houseboat Experience",
        description: "Enjoy a relaxing backwater cruise and discover the natural beauty of Kerala.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
        },
        price: 3500,
        maxGuests: 8,
        location: "Alleppey, Kerala",
        country: "India",
        category: "Experiences"
    },

    // =========================
    // SERVICES (10 LISTINGS)
    // =========================

    {
        title: "Professional Travel Photography",
        description: "Capture your travel memories with a professional local photographer.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e"
        },
        price: 2500,
        maxGuests: 5,
        location: "Goa",
        country: "India",
        category: "Services"
    },
    {
        title: "Local Tour Guide in Delhi",
        description: "Explore Delhi's famous attractions with an experienced local guide.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1587474260584-136574528ed5"
        },
        price: 1800,
        maxGuests: 8,
        location: "New Delhi",
        country: "India",
        category: "Services"
    },
    {
        title: "Airport Pickup Service",
        description: "Enjoy a convenient and comfortable airport pickup with a local driver.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"
        },
        price: 1200,
        maxGuests: 4,
        location: "Bengaluru, Karnataka",
        country: "India",
        category: "Services"
    },
    {
        title: "Traditional Mehendi Artist",
        description: "Get beautiful traditional mehendi designs for celebrations and special occasions.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6"
        },
        price: 1500,
        maxGuests: 2,
        location: "Jaipur, Rajasthan",
        country: "India",
        category: "Services"
    },
    {
        title: "Yoga and Wellness Session",
        description: "Relax and recharge with a guided yoga and meditation session.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"
        },
        price: 1000,
        maxGuests: 8,
        location: "Rishikesh, Uttarakhand",
        country: "India",
        category: "Services"
    },
    {
        title: "Airport Transfer in Hyderabad",
        description: "Comfortable airport pickup and drop service with a professional local driver.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"
        },
        price: 1000,
        maxGuests: 4,
        location: "Hyderabad, Telangana",
        country: "India",
        category: "Services"
    },
    {
        title: "Professional Makeup Artist",
        description: "Get a beautiful professional makeup look for parties, celebrations and special occasions.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2"
        },
        price: 3000,
        maxGuests: 2,
        location: "Mumbai, Maharashtra",
        country: "India",
        category: "Services"
    },
    {
        title: "Personal Travel Photographer in Jaipur",
        description: "Capture memorable photographs at Jaipur's beautiful palaces and historical locations.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d"
        },
        price: 2800,
        maxGuests: 5,
        location: "Jaipur, Rajasthan",
        country: "India",
        category: "Services"
    },
    {
        title: "Private Cooking Experience",
        description: "Enjoy a personalised cooking session and learn to prepare delicious traditional Indian dishes.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1556911220-bff31c812dba"
        },
        price: 2000,
        maxGuests: 6,
        location: "Hyderabad, Telangana",
        country: "India",
        category: "Services"
    },
    {
        title: "Guided Trekking Assistant",
        description: "Explore scenic trekking routes with an experienced local trekking assistant.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1551632811-561732d1e306"
        },
        price: 1800,
        maxGuests: 8,
        location: "Manali, Himachal Pradesh",
        country: "India",
        category: "Services"
    }

];

module.exports = { data: sampleListings };
